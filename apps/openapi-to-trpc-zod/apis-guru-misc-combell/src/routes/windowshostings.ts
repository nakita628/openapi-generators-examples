import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WindowsHostingDetailSchema, WindowsHostingSchema } from '../components'

const t = initTRPC.create()

export const windowshostingsRouter = t.router({
  getWindowshostings: t.procedure
    .input(
      z.object({
        skip: z
          .int32()
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .int32()
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(WindowsHostingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWindowshostingsDomainName: t.procedure
    .input(
      z.object({
        domain_name: z.string().meta({ description: 'The Windows hosting domain name.' }),
        domainName: z.string(),
      }),
    )
    .output(WindowsHostingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
