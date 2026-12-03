import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateRobotApplicationVersionResponseSchema, S3EtagSchema } from '../components'

const t = initTRPC.create()

export const createRobotApplicationVersionRouter = t.router({
  postCreateRobotApplicationVersion: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The application information for the robot application.'),
        ),
        currentRevisionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.\-]*/),
              v.minCodePoints(1),
              v.maxCodePoints(40),
            ),
            v.description(
              'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
            ),
          ),
        ),
        s3Etags: v.optional(
          v.pipe(
            v.array(S3EtagSchema),
            v.description(
              'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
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
              'A SHA256 identifier for the Docker image that you use for your robot application.',
            ),
          ),
        ),
      }),
    )
    .output(CreateRobotApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
