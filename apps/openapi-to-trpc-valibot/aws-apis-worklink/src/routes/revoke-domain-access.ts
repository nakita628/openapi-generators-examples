import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RevokeDomainAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const revokeDomainAccessRouter = t.router({
  postRevokeDomainAccess: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        DomainName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description('The name of the domain.'),
        ),
      }),
    )
    .output(RevokeDomainAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
