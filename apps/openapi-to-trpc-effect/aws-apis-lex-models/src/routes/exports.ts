import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetExportResponseSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExportsNameVersionResourceTypeExportType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/[a-zA-Z_]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          version: Schema.String.check(
            Schema.isPattern(/[0-9]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          resourceType: Schema.Literals(['BOT', 'INTENT', 'SLOT_TYPE']),
          exportType: Schema.Literals(['ALEXA_SKILLS_KIT', 'LEX']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetExportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
