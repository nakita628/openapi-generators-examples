import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        application: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The application information for the robot application.'),
        ),
        sources: v.optional(
          v.pipe(
            v.array(SourceConfigSchema),
            v.description('The sources of the robot application.'),
          ),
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
    .output(UpdateRobotApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
