// Simulated SSE endpoint for real-time match updates
export function GET() {
  const stream = new ReadableStream({
    start(controller) {
      // Send initial connection message
      controller.enqueue('data: {"message": "Connected to match stream"}\n\n')

      // Simulate sending match updates every 5 seconds
      let updateCount = 0
      const interval = setInterval(() => {
        if (updateCount >= 10) {
          clearInterval(interval)
          controller.close()
          return
        }

        const mockUpdate = {
          id: "1",
          homeScore: Math.floor(Math.random() * 5),
          awayScore: Math.floor(Math.random() * 5),
          matchTime: 45 + updateCount * 5,
          status: "live",
        }

        controller.enqueue(`data: ${JSON.stringify(mockUpdate)}\n\n`)
        updateCount++
      }, 5000)
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
