import { forwardRef } from "react";
import { Title } from "@/components/TimeLine/TimelineTitle/styles";

interface TimelineTitleProps {
  color: string;
}

const TimelineTitle = forwardRef<HTMLDivElement, TimelineTitleProps>(
  ({ color }, ref) => {
    return <Title color={color} ref={ref} />;
  }
);

export default TimelineTitle;
