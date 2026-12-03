import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DesiredStatusSchema,
  LaunchTypeSchema,
  ListTasksResponseSchema,
  StringSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTasks',
    description:
      '<p>Returns a list of tasks. You can filter the results by cluster, task definition family, container instance, launch type, what IAM principal started the task, or by the desired status of the task.</p> <p>Recently stopped tasks might appear in the returned results. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      cluster: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListTasks</code> results. If you do not specify a cluster, the default cluster is assumed.',
            }),
        )
        .exactOptional(),
      containerInstance: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The container instance ID or full ARN of the container instance to use when filtering the <code>ListTasks</code> results. Specifying a <code>containerInstance</code> limits the results to tasks that belong to that container instance.',
            }),
        )
        .exactOptional(),
      family: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the task definition family to use when filtering the <code>ListTasks</code> results. Specifying a <code>family</code> limits the results to tasks that belong to that family.',
            }),
        )
        .exactOptional(),
      startedBy: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                '<p>The <code>startedBy</code> value to filter the task results with. Specifying a <code>startedBy</code> value limits the results to tasks that were started with that value.</p> <p>When you specify <code>startedBy</code> as the filter, it must be the only filter that you use.</p>',
            }),
        )
        .exactOptional(),
      serviceName: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the service to use when filtering the <code>ListTasks</code> results. Specifying a <code>serviceName</code> limits the results to tasks that belong to that service.',
            }),
        )
        .exactOptional(),
      desiredStatus: z
        .intersection(
          DesiredStatusSchema,
          z
            .any()
            .meta({
              description:
                "<p>The task desired status to use when filtering the <code>ListTasks</code> results. Specifying a <code>desiredStatus</code> of <code>STOPPED</code> limits the results to tasks that Amazon ECS has set the desired status to <code>STOPPED</code>. This can be useful for debugging tasks that aren't starting properly or have died or finished. The default status filter is <code>RUNNING</code>, which shows tasks that Amazon ECS has set the desired status to <code>RUNNING</code>.</p> <note> <p>Although you can filter results based on a desired status of <code>PENDING</code>, this doesn't return any results. Amazon ECS never sets the desired status of a task to that value (only a task's <code>lastStatus</code> may have a value of <code>PENDING</code>).</p> </note>",
            }),
        )
        .exactOptional(),
      launchType: z
        .intersection(
          LaunchTypeSchema,
          z
            .any()
            .meta({
              description:
                'The launch type to use when filtering the <code>ListTasks</code> results.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
