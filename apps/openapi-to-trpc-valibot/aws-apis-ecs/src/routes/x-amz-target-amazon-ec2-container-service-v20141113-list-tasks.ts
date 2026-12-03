import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DesiredStatusSchema,
  LaunchTypeSchema,
  ListTasksResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListTasksRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTasks: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          cluster: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListTasks</code> results. If you do not specify a cluster, the default cluster is assumed.',
              ),
            ),
          ]),
          containerInstance: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The container instance ID or full ARN of the container instance to use when filtering the <code>ListTasks</code> results. Specifying a <code>containerInstance</code> limits the results to tasks that belong to that container instance.',
              ),
            ),
          ]),
          family: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the task definition family to use when filtering the <code>ListTasks</code> results. Specifying a <code>family</code> limits the results to tasks that belong to that family.',
              ),
            ),
          ]),
          startedBy: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The <code>startedBy</code> value to filter the task results with. Specifying a <code>startedBy</code> value limits the results to tasks that were started with that value.</p> <p>When you specify <code>startedBy</code> as the filter, it must be the only filter that you use.</p>',
              ),
            ),
          ]),
          serviceName: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the service to use when filtering the <code>ListTasks</code> results. Specifying a <code>serviceName</code> limits the results to tasks that belong to that service.',
              ),
            ),
          ]),
          desiredStatus: v.intersect([
            DesiredStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The task desired status to use when filtering the <code>ListTasks</code> results. Specifying a <code>desiredStatus</code> of <code>STOPPED</code> limits the results to tasks that Amazon ECS has set the desired status to <code>STOPPED</code>. This can be useful for debugging tasks that aren't starting properly or have died or finished. The default status filter is <code>RUNNING</code>, which shows tasks that Amazon ECS has set the desired status to <code>RUNNING</code>.</p> <note> <p>Although you can filter results based on a desired status of <code>PENDING</code>, this doesn't return any results. Amazon ECS never sets the desired status of a task to that value (only a task's <code>lastStatus</code> may have a value of <code>PENDING</code>).</p> </note>",
              ),
            ),
          ]),
          launchType: v.intersect([
            LaunchTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The launch type to use when filtering the <code>ListTasks</code> results.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListTasksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
