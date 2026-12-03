import { os } from '@orpc/server'
import * as z from 'zod'
import { ListOutgoingCertificatesResponseSchema } from '../components'

export const getCertificatesOutGoing = os
  .route({
    method: 'GET',
    path: '/certificates-out-going',
    description:
      '<p>Lists certificates that are being transferred but not yet accepted.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListOutgoingCertificates</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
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
  .output(ListOutgoingCertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
