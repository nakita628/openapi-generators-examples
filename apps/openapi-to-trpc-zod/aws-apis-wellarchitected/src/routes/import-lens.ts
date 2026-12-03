import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ImportLensOutputSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const importLensRouter = t.router({
  putImportLens: t.procedure
    .input(
      z.object({
        LensAlias: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          })
          .exactOptional(),
        JSONString: z
          .string()
          .min(2)
          .max(500000)
          .meta({ description: 'The JSON representation of a lens.' }),
        ClientRequestToken: z
          .string()
          .meta({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Tags to associate to a lens.' })
          .exactOptional(),
      }),
    )
    .output(ImportLensOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
