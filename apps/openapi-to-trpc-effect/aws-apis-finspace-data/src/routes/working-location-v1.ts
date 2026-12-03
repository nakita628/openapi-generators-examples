import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWorkingLocationResponseSchema } from '../components'

const t = initTRPC.create()

export const workingLocationV1Router = t.router({
  postWorkingLocationV1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationType: Schema.optionalKey(
            Schema.Literals(['INGESTION', 'SAGEMAKER']).annotate({
              description:
                '<p>Specify the type of the working location.</p> <ul> <li> <p> <code>SAGEMAKER</code> – Use the Amazon S3 location as a temporary location to store data content when working with FinSpace Notebooks that run on SageMaker studio.</p> </li> <li> <p> <code>INGESTION</code> – Use the Amazon S3 location as a staging location to copy your data content and then use the location with the Changeset creation operation.</p> </li> </ul>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkingLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
