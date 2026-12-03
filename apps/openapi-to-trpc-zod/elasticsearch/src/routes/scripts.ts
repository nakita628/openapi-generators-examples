import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GlobalScriptsPainlessExecutePainlessContextSchema,
  GlobalScriptsPainlessExecutePainlessContextSetupSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesNameSchema,
  TypesScriptSchema,
  TypesStoredScriptSchema,
} from '../components'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        _id: TypesIdSchema,
        found: z.boolean(),
        script: TypesStoredScriptSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        context: TypesNameSchema.exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        script: TypesStoredScriptSchema.meta({
          description: 'The script or search template, its parameters, and its language.',
        }),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        context: TypesNameSchema.exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        script: TypesStoredScriptSchema.meta({
          description: 'The script or search template, its parameters, and its language.',
        }),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsIdContext: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        context: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        script: TypesStoredScriptSchema.meta({
          description: 'The script or search template, its parameters, and its language.',
        }),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsIdContext: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        context: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        script: TypesStoredScriptSchema.meta({
          description: 'The script or search template, its parameters, and its language.',
        }),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsPainlessExecute: t.procedure
    .input(
      z.object({
        context: GlobalScriptsPainlessExecutePainlessContextSchema.default('painless_test')
          .meta({
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          })
          .exactOptional(),
        context_setup: GlobalScriptsPainlessExecutePainlessContextSetupSchema.meta({
          description:
            'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
        }).exactOptional(),
        script: TypesScriptSchema.meta({
          description: 'The Painless script to run.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ result: z.object({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsPainlessExecute: t.procedure
    .input(
      z.object({
        context: GlobalScriptsPainlessExecutePainlessContextSchema.default('painless_test')
          .meta({
            description:
              'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          })
          .exactOptional(),
        context_setup: GlobalScriptsPainlessExecutePainlessContextSetupSchema.meta({
          description:
            'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
        }).exactOptional(),
        script: TypesScriptSchema.meta({
          description: 'The Painless script to run.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ result: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
