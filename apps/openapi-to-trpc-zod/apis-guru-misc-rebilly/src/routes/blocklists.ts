import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BlocklistSchema, SelfLinkSchema, ServerTimestampSchema } from '../components'

const t = initTRPC.create()

export const blocklistsRouter = t.router({
  getBlocklists: t.procedure
    .input(
      z.object({
        limit: z.int().min(0).max(1000).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        sort: z.array(z.string()).exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(BlocklistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlocklists: t.procedure
    .input(BlocklistSchema)
    .output(BlocklistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlocklistsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .output(BlocklistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlocklistsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
        _links: z
          .array(SelfLinkSchema)
          .min(1)
          .meta({ description: 'The links related to resource.', readOnly: true })
          .exactOptional(),
        createdTime: ServerTimestampSchema.meta({
          description: 'The blocklist created time.',
        }).exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The blocklist expiration time.' })
          .exactOptional(),
        type: z
          .enum([
            'payment-card',
            'bank-account',
            'customer-id',
            'email',
            'email-domain',
            'ip-address',
            'country',
            'fingerprint',
            'bin',
            'address',
          ])
          .meta({ description: 'The blocklist type.' }),
        updatedTime: ServerTimestampSchema.meta({
          description: 'The blocklist updated time.',
        }).exactOptional(),
        value: z.string().meta({ description: 'The blocklist value.' }),
      }),
    )
    .output(BlocklistSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlocklistsId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
