import { Layout, BookOpen, Layers, FileText, Users, Sparkles } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Layout,
      title: "Create Structured and Professional Layouts",
      description:
        "Design clean, well-organized catalogs, lookbooks, and presentations that clearly communicate product information and brand identity."
    },
    {
      icon: BookOpen,
      title: "Faster Catalog and Collection Creation",
      description:
        "Use templates, master pages, and reusable styles to quickly build and update seasonal collections without starting from scratch."
    },
    {
      icon: Layers,
      title: "Consistent Branding Across All Documents",
      description:
        "Maintain uniform typography, layouts, and visual styles across catalogs, brochures, and presentations for a strong and consistent brand image."
    },
    {
      icon: FileText,
      title: "Print-Ready and Digital-Ready Outputs",
      description:
        "Generate high-quality PDFs and documents optimized for both professional printing and digital sharing with buyers and clients."
    },
    {
      icon: Users,
      title: "Improved Collaboration and Communication",
      description:
        "Align design, marketing, and sales teams with structured documents that combine visuals, product data, and storytelling."
    },
    {
      icon: Sparkles,
      title: "Stronger Product Storytelling and Presentation",
      description:
        "Present collections as cohesive stories rather than individual products, helping brands stand out and engage buyers more effectively."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-peach-600">
          Benefits of REACH Splend
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Create professional catalogs, build consistent brand communication, and present collections with clarity and impact.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-peach-50 p-3 rounded-lg flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-peach-400 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;