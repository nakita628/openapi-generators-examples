import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ControlIdSchema,
  DescribeHomeRegionControlsResultSchema,
  HomeRegionSchema,
  TargetSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControlsRouter =
  t.router({
    postXAmzTargetAWSMigrationHubMultiAccountServiceDescribeHomeRegionControls: t.procedure
      .input(
        v.partial(
          v.object({
            MaxResults: v.string(),
            NextToken: v.string(),
            ControlId: v.intersect([
              ControlIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The <code>ControlID</code> is a unique identifier string of your <code>HomeRegionControl</code> object.',
                ),
              ),
            ]),
            HomeRegion: v.intersect([
              HomeRegionSchema,
              v.pipe(v.any(), v.description("The name of the home region you'd like to view.")),
            ]),
            Target: v.intersect([
              TargetSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The target parameter specifies the identifier to which the home region is applied, which is always of type <code>ACCOUNT</code>. It applies the home region to the current <code>ACCOUNT</code>.',
                ),
              ),
            ]),
          }),
        ),
      )
      .output(DescribeHomeRegionControlsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
