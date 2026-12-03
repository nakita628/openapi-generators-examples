import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSPriceListServiceDescribeServicesRouter } from './x-amz-target-aws-price-list-service-describe-services'
import { XAmzTargetAWSPriceListServiceGetAttributeValuesRouter } from './x-amz-target-aws-price-list-service-get-attribute-values'
import { XAmzTargetAWSPriceListServiceGetPriceListFileUrlRouter } from './x-amz-target-aws-price-list-service-get-price-list-file-url'
import { XAmzTargetAWSPriceListServiceGetProductsRouter } from './x-amz-target-aws-price-list-service-get-products'
import { XAmzTargetAWSPriceListServiceListPriceListsRouter } from './x-amz-target-aws-price-list-service-list-price-lists'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSPriceListServiceDescribeServices:
    XAmzTargetAWSPriceListServiceDescribeServicesRouter,
  XAmzTargetAWSPriceListServiceGetAttributeValues:
    XAmzTargetAWSPriceListServiceGetAttributeValuesRouter,
  XAmzTargetAWSPriceListServiceGetPriceListFileUrl:
    XAmzTargetAWSPriceListServiceGetPriceListFileUrlRouter,
  XAmzTargetAWSPriceListServiceGetProducts: XAmzTargetAWSPriceListServiceGetProductsRouter,
  XAmzTargetAWSPriceListServiceListPriceLists: XAmzTargetAWSPriceListServiceListPriceListsRouter,
})
