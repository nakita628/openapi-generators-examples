import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssistantOverridesSchema,
  CreateSquadDTOSchema,
  SquadMemberDTOSchema,
  SquadSchema,
} from '../components'

const t = initTRPC.create()

export const squadRouter = t.router({
  getSquad: t.procedure
    .input(
      z.object({
        idAny: z.array(z.string()).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(SquadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSquad: t.procedure
    .input(CreateSquadDTOSchema)
    .output(SquadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSquadId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SquadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSquadId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SquadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSquadId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().meta({ description: 'This is the name of the squad.' }).exactOptional(),
        members: z
          .array(SquadMemberDTOSchema)
          .meta({
            description:
              'This is the list of assistants that make up the squad.\n\nThe call will start with the first assistant in the list.',
          }),
        membersOverrides: AssistantOverridesSchema.meta({
          description:
            "This can be used to override all the assistants' settings and provide values for their template variables.\n\nBoth `membersOverrides` and `members[n].assistantOverrides` can be used together. First, `members[n].assistantOverrides` is applied. Then, `membersOverrides` is applied as a global override.",
        }).exactOptional(),
      }),
    )
    .output(SquadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
