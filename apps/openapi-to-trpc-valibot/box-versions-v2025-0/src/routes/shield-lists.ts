import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ shield_list_id: v.string() }))
    .output(ShieldListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShieldListsShieldListId: t.procedure
    .input(
      v.object({
        shield_list_id: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the shield list.'),
          v.metadata({ examples: ['My Shield List'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of Shield List.'),
            v.metadata({ examples: ['A list of things that are shielded'] }),
          ),
        ),
        content: v.intersect([
          ShieldListContentRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
            ),
          ),
        ]),
      }),
    )
    .output(ShieldListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldListsShieldListId: t.procedure
    .input(v.object({ shield_list_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
