import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
  import { Badge } from "@/components/ui/badge"
  import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
  import { mockMessages } from "@/lib/data"
  import { formatDistanceToNow } from "date-fns"
  
  export default function MessageHistoryPage() {
    const getStatusVariant = (status: string) => {
      switch (status) {
        case 'Read':
        case 'Delivered':
          return 'default'
        case 'Sent':
          return 'secondary'
        case 'Failed':
          return 'destructive'
        default:
          return 'outline'
      }
    }
  
    const allMessages = mockMessages.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Message History</CardTitle>
          <CardDescription>
            A log of all messages sent from your sessions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="delivered">Delivered</TabsTrigger>
              <TabsTrigger value="sent">Sent</TabsTrigger>
              <TabsTrigger value="failed">Failed</TabsTrigger>
            </TabsList>
            <div className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Recipient</TableHead>
                    <TableHead className="hidden md:table-cell">Message</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Session</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allMessages.map((message) => (
                    <TableRow key={message.id}>
                      <TableCell className="font-medium">{message.to}</TableCell>
                      <TableCell className="hidden md:table-cell max-w-sm truncate">{message.text}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(message.status)}>
                          {message.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">{message.sessionId}</TableCell>
                      <TableCell>{formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    )
  }
  