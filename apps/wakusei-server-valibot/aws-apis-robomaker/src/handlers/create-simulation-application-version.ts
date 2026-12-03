import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateSimulationApplicationVersionResponseSchema, S3EtagSchema } from '../components'

export const postCreateSimulationApplicationVersion = os
  .route({
    method: 'POST',
    path: '/createSimulationApplicationVersion',
    description: 'Creates a simulation application with a specific revision id.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      application: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The application information for the simulation application.'),
      ),
      currentRevisionId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.\-]*/), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description(
            'The current revision id for the simulation application. If you provide a value and it matches the latest revision ID, a new version will be created.',
          ),
        ),
      ),
      s3Etags: v.optional(
        v.pipe(
          v.array(S3EtagSchema),
          v.description(
            'The Amazon S3 eTag identifier for the zip file bundle that you use to create the simulation application.',
          ),
        ),
      ),
      imageDigest: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/),
            v.minCodePoints(0),
            v.maxCodePoints(72),
          ),
          v.description(
            'The SHA256 digest used to identify the Docker image URI used to created the simulation application.',
          ),
        ),
      ),
    }),
  )
  .output(CreateSimulationApplicationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
