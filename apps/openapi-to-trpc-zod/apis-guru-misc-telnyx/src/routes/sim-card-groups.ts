import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginationMetaSchema,
  SIMCardGroupActionSchema,
  SIMCardGroupCreateSchema,
  SIMCardGroupSchema,
} from '../components'

const t = initTRPC.create()

export const simCardGroupsRouter = t.router({
  getSimCardGroups: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[name]': z
          .uuid()
          .meta({ examples: ['My Test Group'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SIMCardGroupSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardGroups: t.procedure
    .input(SIMCardGroupCreateSchema)
    .output(z.object({ data: SIMCardGroupSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardGroupsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardGroupSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSimCardGroupsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardGroupSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSimCardGroupsId: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        data_limit: z
          .int()
          .meta({
            description:
              'Upper limit on the amount of data the SIM cards, within the group, can use.',
            examples: [2048],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'A user friendly name for the SIM card group.',
            examples: ['My Test Group'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SIMCardGroupSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardGroupsIdActionsRemovePrivateWirelessGateway: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardGroupActionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardGroupsIdActionsSetPrivateWirelessGateway: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        private_wireless_gateway_id: z
          .uuid()
          .meta({
            description: 'The identification of the related Private Wireless Gateway resource.',
            examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
          }),
      }),
    )
    .output(z.object({ data: SIMCardGroupActionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
