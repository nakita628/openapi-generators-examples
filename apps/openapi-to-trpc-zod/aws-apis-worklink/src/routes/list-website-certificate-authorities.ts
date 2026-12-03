import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWebsiteCertificateAuthoritiesResponseSchema } from '../components'

const t = initTRPC.create()

export const listWebsiteCertificateAuthoritiesRouter = t.router({
  postListWebsiteCertificateAuthorities: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      }),
    )
    .output(ListWebsiteCertificateAuthoritiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
