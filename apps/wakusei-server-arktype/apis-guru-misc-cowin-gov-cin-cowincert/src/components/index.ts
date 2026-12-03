import { type } from 'arktype'

export const CertificateRequestSchema = type({ 'beneficiaryId?': 'string', 'mobile?': 'string' })

export type CertificateRequestSchema = typeof CertificateRequestSchema.infer
