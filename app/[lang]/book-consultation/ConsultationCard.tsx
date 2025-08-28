import { Clock, Calendar, Video, Sparkles, BarChart3, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface ConsultationCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  duration: string;
  price: string;
  bookNowText: string;
  isRtl: boolean;
}

export default function ConsultationCard({ icon, title, description, duration, price, bookNowText, isRtl }: ConsultationCardProps) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
      <Card className="h-full flex flex-col border border-blue-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300">
        <CardHeader>
          <div className="flex items-center justify-center mb-6">
            <div className="bg-blue-100 p-6 rounded-full">
              {icon}
            </div>
          </div>
          <CardTitle className="text-3xl text-center mb-2 text-blue-800">{title}</CardTitle>
          <CardDescription className="text-start text-lg text-blue-700">{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow text-start">
          <div className="space-y-6">
            <div className="flex items-center gap-4 justify-center">
              <Clock className={`h-5 w-5 text-blue-600 ${isRtl ? "order-last" : ""}`} />
              <span className="text-lg text-blue-700">{duration}</span>
            </div>
            <div className="flex items-center gap-4 justify-center">
              <Calendar className={`h-5 w-5 text-blue-600 ${isRtl ? "order-last" : ""}`} />
              <span className="text-lg text-blue-700">{price}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full text-lg py-6 group bg-blue-600 text-white hover:bg-blue-700 transition-colors">
            {bookNowText}
            <ArrowRight className={`ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 ${isRtl ? "rotate-180" : ""}`} />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
} 