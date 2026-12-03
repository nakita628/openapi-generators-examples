import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetArtifactUrlResultSchema } from '../components'

const t = initTRPC.create()

export const artifactsRouter = t.router({
  getArtifactsArtifactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artifactId: Schema.String.check(
            Schema.isPattern(/\(\?s\).*/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetArtifactUrlResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
