import { getCerts } from "@/lib/sanity";
import CertificatesClient from "./certificates-client";

export const revalidate = 60;

export default async function CertificatesPage() {
  const certs = await getCerts();
  return <CertificatesClient certs={certs} />;
}
