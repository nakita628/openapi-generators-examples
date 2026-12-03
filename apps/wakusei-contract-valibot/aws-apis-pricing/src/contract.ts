import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CurrencyCodeSchema,
  DescribeServicesResponseSchema,
  EffectiveDateSchema,
  FiltersSchema,
  GetAttributeValuesResponseSchema,
  GetPriceListFileUrlRequestSchema,
  GetPriceListFileUrlResponseSchema,
  GetProductsResponseSchema,
  ListPriceListsResponseSchema,
  RegionCodeSchema,
  ServiceCodeSchema,
  StringSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSPriceListServiceDescribeServices: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPriceListService.DescribeServices',
      description:
        'Returns the metadata for one service or a list of the metadata for all services. Use this without a service code to get the service codes for all services. Use it with a service code, such as <code>AmazonEC2</code>, to get information specific to that service, such as the attribute names available for that service. For example, some of the attribute names available for EC2 are <code>volumeType</code>, <code>maxIopsVolume</code>, <code>operation</code>, <code>locationType</code>, and <code>instanceCapacity10xlarge</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceCode: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
              ),
            ),
          ]),
        ),
        FormatVersion: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeServicesResponseSchema),
  postXAmzTargetAWSPriceListServiceGetAttributeValues: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPriceListService.GetAttributeValues',
      description:
        'Returns a list of attribute values. Attributes are similar to the details in a Price List API offer file. For a list of available attributes, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/reading-an-offer.html#pps-defs">Offer File Definitions</a> in the <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-what-is.html">Billing and Cost Management User Guide</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The service code for the service whose attributes you want to retrieve. For example, if you want the retrieve an EC2 attribute, use <code>AmazonEC2</code>.',
            ),
          ),
        ]),
        AttributeName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the attribute that you want to retrieve the values for, such as <code>volumeType</code>.',
            ),
          ),
        ]),
      }),
    )
    .output(GetAttributeValuesResponseSchema),
  postXAmzTargetAWSPriceListServiceGetPriceListFileUrl: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl',
      description:
        '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This returns the URL that you can retrieve your Price List file from. This URL is based on the <code>PriceListArn</code> and <code>FileFormat</code> that you retrieve from the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_ListPriceLists.html"> <code>ListPriceLists</code> </a> response. </p>',
      successDescription: 'Success',
    })
    .input(GetPriceListFileUrlRequestSchema)
    .output(GetPriceListFileUrlResponseSchema),
  postXAmzTargetAWSPriceListServiceGetProducts: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPriceListService.GetProducts',
      description: 'Returns a list of all products that match the filter criteria.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceCode: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The code for the service whose products you want to retrieve. '),
          ),
        ]),
        Filters: v.optional(
          v.intersect([
            FiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'The list of filters that limit the returned products. only products that match all filters are returned.',
              ),
            ),
          ]),
        ),
        FormatVersion: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetProductsResponseSchema),
  postXAmzTargetAWSPriceListServiceListPriceLists: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSPriceListService.ListPriceLists',
      description:
        '<p> <i> <b>This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the <a href="https://aws.amazon.com/service-terms/">Amazon Web Services Service Terms</a> (Section 1.10).</b> </i> </p> <p>This returns a list of Price List references that the requester if authorized to view, given a <code>ServiceCode</code>, <code>CurrencyCode</code>, and an <code>EffectiveDate</code>. Use without a <code>RegionCode</code> filter to list Price List references from all available Amazon Web Services Regions. Use with a <code>RegionCode</code> filter to get the Price List reference that\'s specific to a specific Amazon Web Services Region. You can use the <code>PriceListArn</code> from the response to get your preferred Price List files through the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_pricing_GetPriceListFileUrl.html"> <code>GetPriceListFileUrl</code> </a> API.</p>',
      successDescription: 'Success',
    })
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
    .output(ListPriceListsResponseSchema),
}
