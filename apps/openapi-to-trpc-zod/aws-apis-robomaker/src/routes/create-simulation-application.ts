import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateSimulationApplicationResponseSchema,
  RenderingEngineTypeSchema,
  RenderingEngineVersionTypeSchema,
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const createSimulationApplicationRouter = t.router({
  postCreateSimulationApplication: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the simulation application.' }),
        sources: z
          .array(SourceConfigSchema)
          .meta({ description: 'The sources of the simulation application.' })
          .exactOptional(),
        simulationSoftwareSuite: z
          .object({
            name: z
              .intersection(
                SimulationSoftwareSuiteTypeSchema,
                z.any().meta({ description: 'The name of the simulation software suite.' }),
              )
              .exactOptional(),
            version: z
              .intersection(
                SimulationSoftwareSuiteVersionTypeSchema,
                z.any().meta({ description: 'The version of the simulation software suite.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a simulation software suite.' }),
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
        renderingEngine: z
          .object({
            name: z
              .intersection(
                RenderingEngineTypeSchema,
                z.any().meta({ description: 'The name of the rendering engine.' }),
              )
              .exactOptional(),
            version: z
              .intersection(
                RenderingEngineVersionTypeSchema,
                z.any().meta({ description: 'The version of the rendering engine.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about a rendering engine.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the simulation application.',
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
    .output(CreateSimulationApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
