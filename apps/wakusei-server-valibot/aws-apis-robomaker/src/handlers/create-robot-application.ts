import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateRobotApplicationResponseSchema,
  RepositoryUrlSchema,
  RobotSoftwareSuiteTypeSchema,
  RobotSoftwareSuiteVersionTypeSchema,
  SourceConfigSchema,
  TagValueSchema,
} from '../components'

export const postCreateRobotApplication = os
  .route({
    method: 'POST',
    path: '/createRobotApplication',
    description: 'Creates a robot application. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the robot application.'),
      ),
      sources: v.optional(
        v.pipe(v.array(SourceConfigSchema), v.description('The sources of the robot application.')),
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
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A map that contains tag keys and tag values that are attached to the robot application.',
          ),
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
  .output(CreateRobotApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
