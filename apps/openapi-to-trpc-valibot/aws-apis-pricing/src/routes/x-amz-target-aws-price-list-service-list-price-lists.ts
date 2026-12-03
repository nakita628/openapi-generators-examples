import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CurrencyCodeSchema,
  EffectiveDateSchema,
  ListPriceListsResponseSchema,
  RegionCodeSchema,
  ServiceCodeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceListPriceListsRouter = t.router({
  postXAmzTargetAWSPriceListServiceListPriceLists: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceCode: v.intersect([
          ServiceCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The service code or the Savings Plan service code for the attributes that you want to retrieve. For example, to get the list of applicable Amazon EC2 price lists, use <code>AmazonEC2</code>. For a full list of service codes containing On-Demand and Reserved Instance (RI) pricing, use the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_DescribeServices.html#awscostmanagement-pricing_DescribeServices-request-FormatVersion"> <code>DescribeServices</code> </a> API.</p> <p>To retrieve the Compute Savings Plan price lists, use <code>ComputeSavingsPlans</code>. To retrieve Machine Learning Savings Plans price lists, use <code>MachineLearningSavingsPlans</code>. </p>',
            ),
          ),
        ]),
        EffectiveDate: v.intersect([
          EffectiveDateSchema,
          v.pipe(
            v.any(),
            v.description('The date that the Price List file prices are effective from. '),
          ),
        ]),
        RegionCode: v.optional(
          v.intersect([
            RegionCodeSchema,
            v.pipe(
              v.any(),
              v.description(
                'This is used to filter the Price List by Amazon Web Services Region. For example, to get the price list only for the <code>US East (N. Virginia)</code> Region, use <code>us-east-1</code>. If nothing is specified, you retrieve price lists for all applicable Regions. The available <code>RegionCode</code> list can be retrieved from <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetAttributeValues.html"> <code>GetAttributeValues</code> </a> API.',
              ),
            ),
          ]),
        ),
        CurrencyCode: v.intersect([
          CurrencyCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The three alphabetical character ISO-4217 currency code that the Price List files are denominated in. ',
            ),
          ),
        ]),
      }),
    )
    .output(ListPriceListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
