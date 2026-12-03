import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWebsiteAuthorizationProvidersResponseSchema } from '../components'

const t = initTRPC.create()

export const listWebsiteAuthorizationProvidersRouter = t.router({
  postListWebsiteAuthorizationProviders: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      }),
    )
    .output(ListWebsiteAuthorizationProvidersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
