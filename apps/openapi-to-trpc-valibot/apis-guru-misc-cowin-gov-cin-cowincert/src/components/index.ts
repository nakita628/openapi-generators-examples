import * as v from 'valibot'

export const CertificateRequestSchema = v.partial(
  v.object({ beneficiaryId: v.string(), mobile: v.string() }),
)

export type CertificateRequestSchema = v.InferOutput<typeof CertificateRequestSchema>
