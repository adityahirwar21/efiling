import React from "react";
import { useParams } from "react-router-dom";
import { findService } from "../data/lookup";
import { NotFoundPage } from "./NotFoundPage";
import { formatINR } from "../data/lookup";
import { usePageMeta } from "../lib/seo";
import type { Service } from "../types";

import { ServiceHero } from "../components/service/ServiceHero";
import { ServiceBenefits } from "../components/service/ServiceBenefits";
import { ServiceDocuments } from "../components/service/ServiceDocuments";
import { ServiceProcess } from "../components/service/ServiceProcess";
import { ServicePricing } from "../components/service/ServicePricing";
import { ServiceFAQ } from "./service/ServiceFaq";

export const ServicePage = () => {
  const { categoryId, serviceId } = useParams();

  const service = findService(categoryId, serviceId);

  if (!service) return <NotFoundPage />;

  return <ServiceView categoryId={categoryId!} service={service} />;
};

const ServiceView = ({ categoryId, service }: { categoryId: string; service: Service }) => {
  usePageMeta({
    title: service.name,
    path: `/${categoryId}/${service.id}`,
    description: `${service.description} Price: ${formatINR(service.pricing.ourPrice)}. Request a callback from E-Filing Cart.`,
  });

  return (
    <div className="pb-20">
      <ServiceHero service={service} />
      <ServiceBenefits highlights={service.highlights} />
      <ServiceDocuments documents={service.documents} />
      <ServiceProcess process={service.process} />
      <ServicePricing pricing={service.pricing} />
      <ServiceFAQ faqs={service.faqs} serviceName={service.name} />
    </div>
  );
};