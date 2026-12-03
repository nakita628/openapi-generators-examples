import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PortainerResourceControlSchema,
  ResourcecontrolsResourceControlCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const resourceControlsRouter = t.router({
  postResourceControls: t.procedure
    .input(ResourcecontrolsResourceControlCreatePayloadSchema)
    .output(PortainerResourceControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourceControlsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        AdministratorsOnly: z
          .boolean()
          .meta({ description: 'Permit access to resource only to admins', examples: [true] })
          .exactOptional(),
        Public: z
          .boolean()
          .meta({
            description: 'Permit access to the associated resource to any user',
            examples: [true],
          })
          .exactOptional(),
        Teams: z
          .array(z.int())
          .meta({
            description: 'List of team identifiers with access to the associated resource',
            examples: [[7]],
          })
          .exactOptional(),
        Users: z
          .array(z.int())
          .meta({
            description: 'List of user identifiers with access to the associated resource',
            examples: [[4]],
          })
          .exactOptional(),
      }),
    )
    .output(PortainerResourceControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourceControlsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
