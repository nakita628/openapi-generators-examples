import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  UpdateRobotApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const updateRobotApplicationRouter = t.router({
  postUpdateRobotApplication: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The application information for the robot application.' }),
        sources: z
          .array(SourceConfigSchema)
          .meta({ description: 'The sources of the robot application.' })
          .exactOptional(),
        robotSoftwareSuite: z
          .object({
            name: z
              .intersection(
                RobotSoftwareSuiteTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The name of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
            version: z
              .intersection(
                RobotSoftwareSuiteVersionTypeSchema,
                z
                  .any()
                  .meta({
                    description: 'The version of the robot software suite (ROS distribution).',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a robot software suite (ROS distribution).' }),
        currentRevisionId: z
          .string()
          .regex(/[a-zA-Z0-9_.\-]*/)
          .min(1)
          .max(40)
          .meta({ description: 'The revision id for the robot application.' })
          .exactOptional(),
        environment: z
          .object({
            uri: z
              .intersection(
                RepositoryUrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Docker image URI for either your robot or simulation applications.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The object that contains the Docker image URI for either your robot or simulation applications.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
