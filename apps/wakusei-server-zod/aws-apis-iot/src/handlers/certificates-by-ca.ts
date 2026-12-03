import { os } from '@orpc/server'
import * as z from 'zod'
import { ListCertificatesByCAResponseSchema } from '../components'

export const getCertificatesByCaCaCertificateId = os
  .route({
    method: 'GET',
    path: '/certificates-by-ca/{caCertificateId}',
    description:
      '<p>List the device certificates signed by the specified CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCertificatesByCA</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      caCertificateId: z
        .string()
        .regex(/(0x)?[a-fA-F0-9]+/)
        .length(64),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      marker: z
        .string()
        .regex(/[A-Za-z0-9+\/]+={0,2}/)
        .max(1024)
        .exactOptional(),
      isAscendingOrder: z.stringbool().exactOptional(),
    }),
  )
  .output(ListCertificatesByCAResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
