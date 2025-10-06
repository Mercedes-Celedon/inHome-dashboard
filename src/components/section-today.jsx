import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SectionToday() {
  return (
    <div>
      <CardTitle className="grid-cols-2 m-3 text-center">
        Today Records
      </CardTitle>
      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-2 px-2 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-2">
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>+ Maximum Temperature </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              35 °C | 70 °F
            </CardTitle>
          </CardHeader>

          <CardHeader>
            <CardDescription>- Minimum Temperature</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              15 °C | 50 °F
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="@container/card">
          <CardHeader>
            <CardDescription>+ Maximum Humidity </CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              67%
            </CardTitle>
          </CardHeader>

          <CardHeader>
            <CardDescription>- Minimum Humidity</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              45%
            </CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
