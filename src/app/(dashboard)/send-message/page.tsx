"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockSessions } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"
import { Send } from "lucide-react"

const formSchema = z.object({
  sessionId: z.string({
    required_error: "Please select a session.",
  }),
  phoneNumber: z.string().min(10, {
    message: "Phone number must be at least 10 digits.",
  }),
  message: z.string().min(1, {
    message: "Message cannot be empty.",
  }).max(1000, {
    message: "Message must not be longer than 1000 characters.",
  }),
})

export default function SendMessagePage() {
  const { toast } = useToast()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Message Sent!",
      description: `Message to ${values.phoneNumber} has been queued.`,
    })
    form.reset({ phoneNumber: '', message: '' })
  }
  
  const activeSessions = mockSessions.filter(s => s.status === 'Connected');

  return (
    <Card className="max-w-2xl mx-auto">
        <CardHeader>
            <CardTitle className="font-headline">Send a Message</CardTitle>
            <CardDescription>Compose and send a WhatsApp message through an active session.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                control={form.control}
                name="sessionId"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Active Session</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a connected session" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {activeSessions.map(session => (
                            <SelectItem key={session.id} value={session.id}>{session.name}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormDescription>
                        Choose which session to send the message from.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Recipient Phone Number</FormLabel>
                    <FormControl>
                        <Input placeholder="+1234567890" {...field} />
                    </FormControl>
                    <FormDescription>
                        Include the country code.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Type your message here..."
                        className="resize-none"
                        {...field}
                        />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                </Button>
            </form>
            </Form>
        </CardContent>
    </Card>
  )
}
