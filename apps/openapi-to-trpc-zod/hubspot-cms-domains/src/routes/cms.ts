import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionResponseWithTotalDomainSchema, DomainSchema } from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  getCmsDomains202609: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsDomains202609DomainId: t.procedure
    .input(z.object({ domainId: z.string().meta({ examples: [null] }) }))
    .output(DomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
