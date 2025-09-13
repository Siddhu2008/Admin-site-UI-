import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface PaymentStatusBadgeProps {
  status: string
  className?: string
}

export function PaymentStatusBadge({ status, className }: PaymentStatusBadgeProps) {
  const getStatusConfig = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return { variant: "secondary" as const, color: "text-yellow-600 bg-yellow-50 border-yellow-200" }
      case "completed":
        return { variant: "default" as const, color: "text-green-600 bg-green-50 border-green-200" }
      case "failed":
        return { variant: "destructive" as const, color: "text-red-600 bg-red-50 border-red-200" }
      case "refunded":
        return { variant: "outline" as const, color: "text-orange-600 bg-orange-50 border-orange-200" }
      default:
        return { variant: "outline" as const, color: "" }
    }
  }

  const config = getStatusConfig(status)

  return (
    <Badge variant={config.variant} className={cn(config.color, className)}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}
