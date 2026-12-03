import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IruPostureProviderListResponseSchema,
  IruPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const iruPostureProvidersRouter = t.router({
  getIruPostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IruPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIruPostureProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        iru_posture_provider: z.strictObject({
          is_disabled: z
            .boolean()
            .meta({
              description:
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              examples: [false],
            })
            .exactOptional(),
          name: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: "Name shown to admins, unique across the account's posture providers",
              examples: ['Iru'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIruPostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIruPostureProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        iru_posture_provider: z.strictObject({
          is_disabled: z
            .boolean()
            .meta({
              description:
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              examples: [false],
            })
            .exactOptional(),
          name: z
            .string()
            .min(1)
            .max(255)
            .meta({
              description: "Name shown to admins, unique across the account's posture providers",
              examples: ['Iru'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIruPostureProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(IruPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
