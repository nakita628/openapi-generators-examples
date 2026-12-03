import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateRobotApplicationResponseSchema,
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createRobotApplicationRouter = t.router({
  postCreateRobotApplication: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the robot application.' }),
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
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the robot application.',
          })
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
    .output(CreateRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
