import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateRobotApplicationVersionResponseSchema, S3EtagSchema } from '../components'

const t = initTRPC.create()

export const createRobotApplicationVersionRouter = t.router({
  postCreateRobotApplicationVersion: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The application information for the robot application.' }),
        currentRevisionId: z
          .string()
          .regex(/[a-zA-Z0-9_.\-]*/)
          .min(1)
          .max(40)
          .meta({
            description:
              'The current revision id for the robot application. If you provide a value and it matches the latest revision ID, a new version will be created.',
          })
          .exactOptional(),
        s3Etags: z
          .array(S3EtagSchema)
          .meta({
            description:
              'The Amazon S3 identifier for the zip file bundle that you use for your robot application.',
          })
          .exactOptional(),
        imageDigest: z
          .string()
          .regex(/[Ss][Hh][Aa]256:[0-9a-fA-F]{64}/)
          .min(0)
          .max(72)
          .meta({
            description:
              'A SHA256 identifier for the Docker image that you use for your robot application.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRobotApplicationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
