import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RenderingEngineTypeSchema,
  RenderingEngineVersionTypeSchema,
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SimulationSoftwareSuiteTypeSchema,
  SimulationSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  UpdateSimulationApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const updateSimulationApplicationRouter = t.router({
  postUpdateSimulationApplication: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The application information for the simulation application.'),
        ),
        sources: v.optional(
          v.pipe(
            v.array(SourceConfigSchema),
            v.description('The sources of the simulation application.'),
          ),
        ),
        simulationSoftwareSuite: v.pipe(
          v.partial(
            v.object({
              name: v.intersect([
                SimulationSoftwareSuiteTypeSchema,
                v.pipe(v.any(), v.description('The name of the simulation software suite.')),
              ]),
              version: v.intersect([
                SimulationSoftwareSuiteVersionTypeSchema,
                v.pipe(v.any(), v.description('The version of the simulation software suite.')),
              ]),
            }),
          ),
          v.description('Information about a simulation software suite.'),
        ),
        robotSoftwareSuite: v.pipe(
          v.partial(
            v.object({
              name: v.intersect([
                RobotSoftwareSuiteTypeSchema,
                v.pipe(
                  v.any(),
                  v.description('The name of the robot software suite (ROS distribution).'),
                ),
              ]),
              version: v.intersect([
                RobotSoftwareSuiteVersionTypeSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the robot software suite (ROS distribution).'),
                ),
              ]),
            }),
          ),
          v.description('Information about a robot software suite (ROS distribution).'),
        ),
        renderingEngine: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  RenderingEngineTypeSchema,
                  v.pipe(v.any(), v.description('The name of the rendering engine.')),
                ]),
                version: v.intersect([
                  RenderingEngineVersionTypeSchema,
                  v.pipe(v.any(), v.description('The version of the rendering engine.')),
                ]),
              }),
            ),
            v.description('Information about a rendering engine.'),
          ),
        ),
        currentRevisionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.\-]*/),
              v.minCodePoints(1),
              v.maxCodePoints(40),
            ),
            v.description('The revision id for the robot application.'),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                uri: v.intersect([
                  RepositoryUrlSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Docker image URI for either your robot or simulation applications.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The object that contains the Docker image URI for either your robot or simulation applications.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateSimulationApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
