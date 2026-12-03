import * as z from 'zod'

export const CertificateRequestSchema = z.object({
  beneficiaryId: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
})

export type CertificateRequestSchema = z.infer<typeof CertificateRequestSchema>
