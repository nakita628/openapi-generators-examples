import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: TypesIdSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(
      v.object({
        _id: TypesIdSchema,
        found: v.boolean(),
        script: v.optional(TypesStoredScriptSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        context: v.optional(TypesNameSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        script: v.pipe(
          TypesStoredScriptSchema,
          v.description('The script or search template, its parameters, and its language.'),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        context: v.optional(TypesNameSchema),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        script: v.pipe(
          TypesStoredScriptSchema,
          v.description('The script or search template, its parameters, and its language.'),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScriptsId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScriptsIdContext: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        context: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        script: v.pipe(
          TypesStoredScriptSchema,
          v.description('The script or search template, its parameters, and its language.'),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsIdContext: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        context: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        script: v.pipe(
          TypesStoredScriptSchema,
          v.description('The script or search template, its parameters, and its language.'),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScriptsPainlessExecute: t.procedure
    .input(
      v.object({
        context: v.pipe(
          v.optional(GlobalScriptsPainlessExecutePainlessContextSchema, 'painless_test'),
          v.description(
            'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          ),
        ),
        context_setup: v.optional(
          v.pipe(
            GlobalScriptsPainlessExecutePainlessContextSetupSchema,
            v.description(
              'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
            ),
          ),
        ),
        script: v.optional(v.pipe(TypesScriptSchema, v.description('The Painless script to run.'))),
      }),
    )
    .output(v.object({ result: v.object({}) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScriptsPainlessExecute: t.procedure
    .input(
      v.object({
        context: v.pipe(
          v.optional(GlobalScriptsPainlessExecutePainlessContextSchema, 'painless_test'),
          v.description(
            'The context that the script should run in.\nNOTE: Result ordering in the field contexts is not guaranteed.',
          ),
        ),
        context_setup: v.optional(
          v.pipe(
            GlobalScriptsPainlessExecutePainlessContextSetupSchema,
            v.description(
              'Additional parameters for the `context`.\nNOTE: This parameter is required for all contexts except `painless_test`, which is the default if no value is provided for `context`.',
            ),
          ),
        ),
        script: v.optional(v.pipe(TypesScriptSchema, v.description('The Painless script to run.'))),
      }),
    )
    .output(v.object({ result: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
