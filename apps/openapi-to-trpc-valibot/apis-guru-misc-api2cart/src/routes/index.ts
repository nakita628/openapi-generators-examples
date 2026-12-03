import { initTRPC } from '@trpc/server'
import { accountCartAddJsonRouter } from './account-cart-add-json'
import { accountCartListJsonRouter } from './account-cart-list-json'
import { accountConfigUpdateJsonRouter } from './account-config-update-json'
import { accountFailedWebhooksJsonRouter } from './account-failed-webhooks-json'
import { accountSupportedPlatformsJsonRouter } from './account-supported-platforms-json'
import { attributeAddJsonRouter } from './attribute-add-json'
import { attributeAssignGroupJsonRouter } from './attribute-assign-group-json'
import { attributeAssignSetJsonRouter } from './attribute-assign-set-json'
import { attributeAttributesetListJsonRouter } from './attribute-attributeset-list-json'
import { attributeCountJsonRouter } from './attribute-count-json'
import { attributeDeleteJsonRouter } from './attribute-delete-json'
import { attributeGroupListJsonRouter } from './attribute-group-list-json'
import { attributeInfoJsonRouter } from './attribute-info-json'
import { attributeListJsonRouter } from './attribute-list-json'
import { attributeTypeListJsonRouter } from './attribute-type-list-json'
import { attributeUnassignGroupJsonRouter } from './attribute-unassign-group-json'
import { attributeUnassignSetJsonRouter } from './attribute-unassign-set-json'
import { attributeUpdateJsonRouter } from './attribute-update-json'
import { basketInfoJsonRouter } from './basket-info-json'
import { basketItemAddJsonRouter } from './basket-item-add-json'
import { basketLiveShippingServiceCreateJsonRouter } from './basket-live-shipping-service-create-json'
import { basketLiveShippingServiceDeleteJsonRouter } from './basket-live-shipping-service-delete-json'
import { basketLiveShippingServiceListJsonRouter } from './basket-live-shipping-service-list-json'
import { bridgeDeleteJsonRouter } from './bridge-delete-json'
import { bridgeDownloadFileRouter } from './bridge-download-file'
import { bridgeUpdateJsonRouter } from './bridge-update-json'
import { cartBridgeJsonRouter } from './cart-bridge-json'
import { cartCatalogPriceRulesCountJsonRouter } from './cart-catalog-price-rules-count-json'
import { cartCatalogPriceRulesListJsonRouter } from './cart-catalog-price-rules-list-json'
import { cartClearCacheJsonRouter } from './cart-clear-cache-json'
import { cartConfigJsonRouter } from './cart-config-json'
import { cartConfigUpdateJsonRouter } from './cart-config-update-json'
import { cartCouponAddJsonRouter } from './cart-coupon-add-json'
import { cartCouponConditionAddJsonRouter } from './cart-coupon-condition-add-json'
import { cartCouponCountJsonRouter } from './cart-coupon-count-json'
import { cartCouponDeleteJsonRouter } from './cart-coupon-delete-json'
import { cartCouponListJsonRouter } from './cart-coupon-list-json'
import { cartCreateJsonRouter } from './cart-create-json'
import { cartDeleteJsonRouter } from './cart-delete-json'
import { cartDisconnectJsonRouter } from './cart-disconnect-json'
import { cartGiftcardAddJsonRouter } from './cart-giftcard-add-json'
import { cartGiftcardCountJsonRouter } from './cart-giftcard-count-json'
import { cartGiftcardListJsonRouter } from './cart-giftcard-list-json'
import { cartInfoJsonRouter } from './cart-info-json'
import { cartListJsonRouter } from './cart-list-json'
import { cartMetaDataListJsonRouter } from './cart-meta-data-list-json'
import { cartMetaDataSetJsonRouter } from './cart-meta-data-set-json'
import { cartMetaDataUnsetJsonRouter } from './cart-meta-data-unset-json'
import { cartMethodsJsonRouter } from './cart-methods-json'
import { cartPluginListJsonRouter } from './cart-plugin-list-json'
import { cartScriptAddJsonRouter } from './cart-script-add-json'
import { cartScriptDeleteJsonRouter } from './cart-script-delete-json'
import { cartScriptListJsonRouter } from './cart-script-list-json'
import { cartShippingZonesListJsonRouter } from './cart-shipping-zones-list-json'
import { cartValidateJsonRouter } from './cart-validate-json'
import { categoryAddJsonRouter } from './category-add-json'
import { categoryAssignJsonRouter } from './category-assign-json'
import { categoryCountJsonRouter } from './category-count-json'
import { categoryDeleteJsonRouter } from './category-delete-json'
import { categoryFindJsonRouter } from './category-find-json'
import { categoryImageAddJsonRouter } from './category-image-add-json'
import { categoryImageDeleteJsonRouter } from './category-image-delete-json'
import { categoryInfoJsonRouter } from './category-info-json'
import { categoryListJsonRouter } from './category-list-json'
import { categoryUnassignJsonRouter } from './category-unassign-json'
import { categoryUpdateJsonRouter } from './category-update-json'
import { customerAddJsonRouter } from './customer-add-json'
import { customerAttributeListJsonRouter } from './customer-attribute-list-json'
import { customerCountJsonRouter } from './customer-count-json'
import { customerFindJsonRouter } from './customer-find-json'
import { customerGroupAddJsonRouter } from './customer-group-add-json'
import { customerGroupListJsonRouter } from './customer-group-list-json'
import { customerInfoJsonRouter } from './customer-info-json'
import { customerListJsonRouter } from './customer-list-json'
import { customerUpdateJsonRouter } from './customer-update-json'
import { orderAbandonedListJsonRouter } from './order-abandoned-list-json'
import { orderAddJsonRouter } from './order-add-json'
import { orderCountJsonRouter } from './order-count-json'
import { orderFinancialStatusListJsonRouter } from './order-financial-status-list-json'
import { orderFindJsonRouter } from './order-find-json'
import { orderFulfillmentStatusListJsonRouter } from './order-fulfillment-status-list-json'
import { orderInfoJsonRouter } from './order-info-json'
import { orderListJsonRouter } from './order-list-json'
import { orderPreestimateShippingListJsonRouter } from './order-preestimate-shipping-list-json'
import { orderRefundAddJsonRouter } from './order-refund-add-json'
import { orderShipmentAddJsonRouter } from './order-shipment-add-json'
import { orderShipmentDeleteJsonRouter } from './order-shipment-delete-json'
import { orderShipmentInfoJsonRouter } from './order-shipment-info-json'
import { orderShipmentListJsonRouter } from './order-shipment-list-json'
import { orderShipmentTrackingAddJsonRouter } from './order-shipment-tracking-add-json'
import { orderShipmentUpdateJsonRouter } from './order-shipment-update-json'
import { orderStatusListJsonRouter } from './order-status-list-json'
import { orderTransactionListJsonRouter } from './order-transaction-list-json'
import { orderUpdateJsonRouter } from './order-update-json'
import { productAddJsonRouter } from './product-add-json'
import { productAttributeListJsonRouter } from './product-attribute-list-json'
import { productAttributeValueSetJsonRouter } from './product-attribute-value-set-json'
import { productAttributeValueUnsetJsonRouter } from './product-attribute-value-unset-json'
import { productBrandListJsonRouter } from './product-brand-list-json'
import { productChildItemFindJsonRouter } from './product-child-item-find-json'
import { productChildItemInfoJsonRouter } from './product-child-item-info-json'
import { productChildItemListJsonRouter } from './product-child-item-list-json'
import { productCountJsonRouter } from './product-count-json'
import { productCurrencyAddJsonRouter } from './product-currency-add-json'
import { productCurrencyListJsonRouter } from './product-currency-list-json'
import { productDeleteJsonRouter } from './product-delete-json'
import { productFieldsJsonRouter } from './product-fields-json'
import { productFindJsonRouter } from './product-find-json'
import { productImageAddJsonRouter } from './product-image-add-json'
import { productImageDeleteJsonRouter } from './product-image-delete-json'
import { productImageUpdateJsonRouter } from './product-image-update-json'
import { productInfoJsonRouter } from './product-info-json'
import { productListJsonRouter } from './product-list-json'
import { productManufacturerAddJsonRouter } from './product-manufacturer-add-json'
import { productOptionAddJsonRouter } from './product-option-add-json'
import { productOptionAssignJsonRouter } from './product-option-assign-json'
import { productOptionListJsonRouter } from './product-option-list-json'
import { productOptionValueAddJsonRouter } from './product-option-value-add-json'
import { productOptionValueAssignJsonRouter } from './product-option-value-assign-json'
import { productOptionValueUpdateJsonRouter } from './product-option-value-update-json'
import { productPriceAddJsonRouter } from './product-price-add-json'
import { productPriceDeleteJsonRouter } from './product-price-delete-json'
import { productPriceUpdateJsonRouter } from './product-price-update-json'
import { productReviewListJsonRouter } from './product-review-list-json'
import { productStoreAssignJsonRouter } from './product-store-assign-json'
import { productTaxAddJsonRouter } from './product-tax-add-json'
import { productUpdateJsonRouter } from './product-update-json'
import { productVariantAddJsonRouter } from './product-variant-add-json'
import { productVariantCountJsonRouter } from './product-variant-count-json'
import { productVariantDeleteJsonRouter } from './product-variant-delete-json'
import { productVariantImageAddJsonRouter } from './product-variant-image-add-json'
import { productVariantImageDeleteJsonRouter } from './product-variant-image-delete-json'
import { productVariantInfoJsonRouter } from './product-variant-info-json'
import { productVariantListJsonRouter } from './product-variant-list-json'
import { productVariantPriceAddJsonRouter } from './product-variant-price-add-json'
import { productVariantPriceDeleteJsonRouter } from './product-variant-price-delete-json'
import { productVariantPriceUpdateJsonRouter } from './product-variant-price-update-json'
import { productVariantUpdateJsonRouter } from './product-variant-update-json'
import { subscriberListJsonRouter } from './subscriber-list-json'
import { taxClassInfoJsonRouter } from './tax-class-info-json'
import { webhookCountJsonRouter } from './webhook-count-json'
import { webhookCreateJsonRouter } from './webhook-create-json'
import { webhookDeleteJsonRouter } from './webhook-delete-json'
import { webhookEventsJsonRouter } from './webhook-events-json'
import { webhookListJsonRouter } from './webhook-list-json'
import { webhookUpdateJsonRouter } from './webhook-update-json'

const t = initTRPC.create()

export const appRouter = t.router({
  accountCartAddJson: accountCartAddJsonRouter,
  accountCartListJson: accountCartListJsonRouter,
  accountConfigUpdateJson: accountConfigUpdateJsonRouter,
  accountFailedWebhooksJson: accountFailedWebhooksJsonRouter,
  accountSupportedPlatformsJson: accountSupportedPlatformsJsonRouter,
  attributeAddJson: attributeAddJsonRouter,
  attributeAssignGroupJson: attributeAssignGroupJsonRouter,
  attributeAssignSetJson: attributeAssignSetJsonRouter,
  attributeAttributesetListJson: attributeAttributesetListJsonRouter,
  attributeCountJson: attributeCountJsonRouter,
  attributeDeleteJson: attributeDeleteJsonRouter,
  attributeGroupListJson: attributeGroupListJsonRouter,
  attributeInfoJson: attributeInfoJsonRouter,
  attributeListJson: attributeListJsonRouter,
  attributeTypeListJson: attributeTypeListJsonRouter,
  attributeUnassignGroupJson: attributeUnassignGroupJsonRouter,
  attributeUnassignSetJson: attributeUnassignSetJsonRouter,
  attributeUpdateJson: attributeUpdateJsonRouter,
  basketInfoJson: basketInfoJsonRouter,
  basketItemAddJson: basketItemAddJsonRouter,
  basketLiveShippingServiceCreateJson: basketLiveShippingServiceCreateJsonRouter,
  basketLiveShippingServiceDeleteJson: basketLiveShippingServiceDeleteJsonRouter,
  basketLiveShippingServiceListJson: basketLiveShippingServiceListJsonRouter,
  bridgeDeleteJson: bridgeDeleteJsonRouter,
  bridgeDownloadFile: bridgeDownloadFileRouter,
  bridgeUpdateJson: bridgeUpdateJsonRouter,
  cartBridgeJson: cartBridgeJsonRouter,
  cartCatalogPriceRulesCountJson: cartCatalogPriceRulesCountJsonRouter,
  cartCatalogPriceRulesListJson: cartCatalogPriceRulesListJsonRouter,
  cartClearCacheJson: cartClearCacheJsonRouter,
  cartConfigJson: cartConfigJsonRouter,
  cartConfigUpdateJson: cartConfigUpdateJsonRouter,
  cartCouponAddJson: cartCouponAddJsonRouter,
  cartCouponConditionAddJson: cartCouponConditionAddJsonRouter,
  cartCouponCountJson: cartCouponCountJsonRouter,
  cartCouponDeleteJson: cartCouponDeleteJsonRouter,
  cartCouponListJson: cartCouponListJsonRouter,
  cartCreateJson: cartCreateJsonRouter,
  cartDeleteJson: cartDeleteJsonRouter,
  cartDisconnectJson: cartDisconnectJsonRouter,
  cartGiftcardAddJson: cartGiftcardAddJsonRouter,
  cartGiftcardCountJson: cartGiftcardCountJsonRouter,
  cartGiftcardListJson: cartGiftcardListJsonRouter,
  cartInfoJson: cartInfoJsonRouter,
  cartListJson: cartListJsonRouter,
  cartMetaDataListJson: cartMetaDataListJsonRouter,
  cartMetaDataSetJson: cartMetaDataSetJsonRouter,
  cartMetaDataUnsetJson: cartMetaDataUnsetJsonRouter,
  cartMethodsJson: cartMethodsJsonRouter,
  cartPluginListJson: cartPluginListJsonRouter,
  cartScriptAddJson: cartScriptAddJsonRouter,
  cartScriptDeleteJson: cartScriptDeleteJsonRouter,
  cartScriptListJson: cartScriptListJsonRouter,
  cartShippingZonesListJson: cartShippingZonesListJsonRouter,
  cartValidateJson: cartValidateJsonRouter,
  categoryAddJson: categoryAddJsonRouter,
  categoryAssignJson: categoryAssignJsonRouter,
  categoryCountJson: categoryCountJsonRouter,
  categoryDeleteJson: categoryDeleteJsonRouter,
  categoryFindJson: categoryFindJsonRouter,
  categoryImageAddJson: categoryImageAddJsonRouter,
  categoryImageDeleteJson: categoryImageDeleteJsonRouter,
  categoryInfoJson: categoryInfoJsonRouter,
  categoryListJson: categoryListJsonRouter,
  categoryUnassignJson: categoryUnassignJsonRouter,
  categoryUpdateJson: categoryUpdateJsonRouter,
  customerAddJson: customerAddJsonRouter,
  customerAttributeListJson: customerAttributeListJsonRouter,
  customerCountJson: customerCountJsonRouter,
  customerFindJson: customerFindJsonRouter,
  customerGroupAddJson: customerGroupAddJsonRouter,
  customerGroupListJson: customerGroupListJsonRouter,
  customerInfoJson: customerInfoJsonRouter,
  customerListJson: customerListJsonRouter,
  customerUpdateJson: customerUpdateJsonRouter,
  orderAbandonedListJson: orderAbandonedListJsonRouter,
  orderAddJson: orderAddJsonRouter,
  orderCountJson: orderCountJsonRouter,
  orderFinancialStatusListJson: orderFinancialStatusListJsonRouter,
  orderFindJson: orderFindJsonRouter,
  orderFulfillmentStatusListJson: orderFulfillmentStatusListJsonRouter,
  orderInfoJson: orderInfoJsonRouter,
  orderListJson: orderListJsonRouter,
  orderPreestimateShippingListJson: orderPreestimateShippingListJsonRouter,
  orderRefundAddJson: orderRefundAddJsonRouter,
  orderShipmentAddJson: orderShipmentAddJsonRouter,
  orderShipmentDeleteJson: orderShipmentDeleteJsonRouter,
  orderShipmentInfoJson: orderShipmentInfoJsonRouter,
  orderShipmentListJson: orderShipmentListJsonRouter,
  orderShipmentTrackingAddJson: orderShipmentTrackingAddJsonRouter,
  orderShipmentUpdateJson: orderShipmentUpdateJsonRouter,
  orderStatusListJson: orderStatusListJsonRouter,
  orderTransactionListJson: orderTransactionListJsonRouter,
  orderUpdateJson: orderUpdateJsonRouter,
  productAddJson: productAddJsonRouter,
  productAttributeListJson: productAttributeListJsonRouter,
  productAttributeValueSetJson: productAttributeValueSetJsonRouter,
  productAttributeValueUnsetJson: productAttributeValueUnsetJsonRouter,
  productBrandListJson: productBrandListJsonRouter,
  productChildItemFindJson: productChildItemFindJsonRouter,
  productChildItemInfoJson: productChildItemInfoJsonRouter,
  productChildItemListJson: productChildItemListJsonRouter,
  productCountJson: productCountJsonRouter,
  productCurrencyAddJson: productCurrencyAddJsonRouter,
  productCurrencyListJson: productCurrencyListJsonRouter,
  productDeleteJson: productDeleteJsonRouter,
  productFieldsJson: productFieldsJsonRouter,
  productFindJson: productFindJsonRouter,
  productImageAddJson: productImageAddJsonRouter,
  productImageDeleteJson: productImageDeleteJsonRouter,
  productImageUpdateJson: productImageUpdateJsonRouter,
  productInfoJson: productInfoJsonRouter,
  productListJson: productListJsonRouter,
  productManufacturerAddJson: productManufacturerAddJsonRouter,
  productOptionAddJson: productOptionAddJsonRouter,
  productOptionAssignJson: productOptionAssignJsonRouter,
  productOptionListJson: productOptionListJsonRouter,
  productOptionValueAddJson: productOptionValueAddJsonRouter,
  productOptionValueAssignJson: productOptionValueAssignJsonRouter,
  productOptionValueUpdateJson: productOptionValueUpdateJsonRouter,
  productPriceAddJson: productPriceAddJsonRouter,
  productPriceDeleteJson: productPriceDeleteJsonRouter,
  productPriceUpdateJson: productPriceUpdateJsonRouter,
  productReviewListJson: productReviewListJsonRouter,
  productStoreAssignJson: productStoreAssignJsonRouter,
  productTaxAddJson: productTaxAddJsonRouter,
  productUpdateJson: productUpdateJsonRouter,
  productVariantAddJson: productVariantAddJsonRouter,
  productVariantCountJson: productVariantCountJsonRouter,
  productVariantDeleteJson: productVariantDeleteJsonRouter,
  productVariantImageAddJson: productVariantImageAddJsonRouter,
  productVariantImageDeleteJson: productVariantImageDeleteJsonRouter,
  productVariantInfoJson: productVariantInfoJsonRouter,
  productVariantListJson: productVariantListJsonRouter,
  productVariantPriceAddJson: productVariantPriceAddJsonRouter,
  productVariantPriceDeleteJson: productVariantPriceDeleteJsonRouter,
  productVariantPriceUpdateJson: productVariantPriceUpdateJsonRouter,
  productVariantUpdateJson: productVariantUpdateJsonRouter,
  subscriberListJson: subscriberListJsonRouter,
  taxClassInfoJson: taxClassInfoJsonRouter,
  webhookCountJson: webhookCountJsonRouter,
  webhookCreateJson: webhookCreateJsonRouter,
  webhookDeleteJson: webhookDeleteJsonRouter,
  webhookEventsJson: webhookEventsJsonRouter,
  webhookListJson: webhookListJsonRouter,
  webhookUpdateJson: webhookUpdateJsonRouter,
})
