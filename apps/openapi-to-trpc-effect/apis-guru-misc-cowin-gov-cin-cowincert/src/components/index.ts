import { Schema } from 'effect'

export const CertificateRequestSchema = Schema.Struct({
  beneficiaryId: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
})

export type CertificateRequestSchema = Schema.Schema.Type<typeof CertificateRequestSchema>
