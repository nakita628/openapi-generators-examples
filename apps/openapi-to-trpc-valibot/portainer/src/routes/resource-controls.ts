import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(v.number(), v.integer()),
        AdministratorsOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Permit access to resource only to admins'),
            v.metadata({ examples: [true] }),
          ),
        ),
        Public: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Permit access to the associated resource to any user'),
            v.metadata({ examples: [true] }),
          ),
        ),
        Teams: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('List of team identifiers with access to the associated resource'),
            v.metadata({ examples: [[7]] }),
          ),
        ),
        Users: v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('List of user identifiers with access to the associated resource'),
            v.metadata({ examples: [[4]] }),
          ),
        ),
      }),
    )
    .output(PortainerResourceControlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourceControlsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
