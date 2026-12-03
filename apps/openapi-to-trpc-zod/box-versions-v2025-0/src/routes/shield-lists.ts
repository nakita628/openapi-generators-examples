import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShieldListContentRequestSchema,
  ShieldListSchema,
  ShieldListsCreateSchema,
  ShieldListsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldListsRouter = t.router({
  getShieldLists: t.procedure.output(ShieldListsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postShieldLists: t.procedure
    .input(ShieldListsCreateSchema)
    .output(ShieldListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldListsShieldListId: t.procedure
    .input(z.object({ shield_list_id: z.string() }))
    .output(ShieldListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShieldListsShieldListId: t.procedure
    .input(
      z.object({
        shield_list_id: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the shield list.', examples: ['My Shield List'] }),
        description: z
          .string()
          .meta({
            description: 'Optional description of Shield List.',
            examples: ['A list of things that are shielded'],
          })
          .exactOptional(),
        content: z.intersection(
          ShieldListContentRequestSchema,
          z
            .any()
            .meta({
              description:
                'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
            }),
        ),
      }),
    )
    .output(ShieldListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldListsShieldListId: t.procedure
    .input(z.object({ shield_list_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
