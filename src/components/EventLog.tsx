import { ScrollArea } from "@/components/ui/scroll-area";

interface LogEvent {
  id: string;
  timestamp: string;
  message: string;
  type: 'normal' | 'alert' | 'warning' | 'info';
}

interface EventLogProps {
  events: LogEvent[];
}

const EventLog = ({ events }: EventLogProps) => {

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return '🚨';
      case 'warning':
        return '⚠️';
      case 'normal':
        return '✅';
      case 'info':
      default:
        return 'ℹ️';
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'alert':
        return 'text-status-alert';
      case 'warning':
        return 'text-status-warning';
      case 'normal':
        return 'text-status-normal';
      case 'info':
      default:
        return 'text-primary';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-lg">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <span>Event Log</span>
          <div className="ml-auto text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
            {events.length} events
          </div>
        </h3>
      </div>
      
      <ScrollArea className="h-80">
        <div className="p-4 space-y-3">
          {events.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No events recorded yet</p>
            </div>
          ) : (
            events.map((event) => (
              <div
                key={event.id}
                className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
              >
                <span className="text-lg flex-shrink-0 mt-0.5">
                  {getEventIcon(event.type)}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-mono text-muted-foreground bg-background px-2 py-0.5 rounded">
                      {event.timestamp}
                    </span>
                  </div>
                  <p className={`text-sm font-medium ${getEventColor(event.type)}`}>
                    {event.message}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
      
      {/* TODO: Connect to WebSocket/API for real-time event updates */}
    </div>
  );
};

export default EventLog;