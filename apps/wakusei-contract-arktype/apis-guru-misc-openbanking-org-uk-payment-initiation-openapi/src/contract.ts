import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  FileSchema,
  OBWriteDomestic2Schema,
  OBWriteDomesticConsent4Schema,
  OBWriteDomesticConsentResponse5Schema,
  OBWriteDomesticResponse5Schema,
  OBWriteDomesticScheduled2Schema,
  OBWriteDomesticScheduledConsent4Schema,
  OBWriteDomesticScheduledConsentResponse5Schema,
  OBWriteDomesticScheduledResponse5Schema,
  OBWriteDomesticStandingOrder3Schema,
  OBWriteDomesticStandingOrderConsent5Schema,
  OBWriteDomesticStandingOrderConsentResponse6Schema,
  OBWriteDomesticStandingOrderResponse6Schema,
  OBWriteFile2Schema,
  OBWriteFileConsent3Schema,
  OBWriteFileConsentResponse4Schema,
  OBWriteFileResponse3Schema,
  OBWriteFundsConfirmationResponse1Schema,
  OBWriteInternational3Schema,
  OBWriteInternationalConsent5Schema,
  OBWriteInternationalConsentResponse6Schema,
  OBWriteInternationalResponse5Schema,
  OBWriteInternationalScheduled3Schema,
  OBWriteInternationalScheduledConsent5Schema,
  OBWriteInternationalScheduledConsentResponse6Schema,
  OBWriteInternationalScheduledResponse6Schema,
  OBWriteInternationalStandingOrder4Schema,
  OBWriteInternationalStandingOrderConsent6Schema,
  OBWriteInternationalStandingOrderConsentResponse7Schema,
  OBWriteInternationalStandingOrderResponse7Schema,
  OBWritePaymentDetailsResponse1Schema,
} from './components'

export const contract = {
  postDomesticPaymentConsents: oc
    .route({
      method: 'POST',
      path: '/domestic-payment-consents',
      tags: ['Domestic Payments'],
      summary: 'Create Domestic Payment Consents',
      successStatus: 201,
      successDescription: 'Domestic Payment Consents Created',
    })
    .input(OBWriteDomesticConsent4Schema)
    .output(OBWriteDomesticConsentResponse5Schema),
  getDomesticPaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/domestic-payment-consents/{ConsentId}',
      tags: ['Domestic Payments'],
      summary: 'Get Domestic Payment Consents',
      successDescription: 'Domestic Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteDomesticConsentResponse5Schema),
  getDomesticPaymentConsentsConsentIdFundsConfirmation: oc
    .route({
      method: 'GET',
      path: '/domestic-payment-consents/{ConsentId}/funds-confirmation',
      tags: ['Domestic Payments'],
      summary: 'Get Domestic Payment Consents Funds Confirmation',
      successDescription: 'Domestic Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteFundsConfirmationResponse1Schema),
  postDomesticPayments: oc
    .route({
      method: 'POST',
      path: '/domestic-payments',
      tags: ['Domestic Payments'],
      summary: 'Create Domestic Payments',
      successStatus: 201,
      successDescription: 'Domestic Payments Created',
    })
    .input(OBWriteDomestic2Schema)
    .output(OBWriteDomesticResponse5Schema),
  getDomesticPaymentsDomesticPaymentId: oc
    .route({
      method: 'GET',
      path: '/domestic-payments/{DomesticPaymentId}',
      tags: ['Domestic Payments'],
      summary: 'Get Domestic Payments',
      successDescription: 'Domestic Payments Read',
    })
    .input(type({ DomesticPaymentId: type('string') }))
    .output(OBWriteDomesticResponse5Schema),
  getDomesticPaymentsDomesticPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/domestic-payments/{DomesticPaymentId}/payment-details',
      tags: ['Payment Details'],
      summary: 'Get Payment Details',
      successDescription: 'Payment Details Read',
    })
    .input(type({ DomesticPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postDomesticScheduledPaymentConsents: oc
    .route({
      method: 'POST',
      path: '/domestic-scheduled-payment-consents',
      tags: ['Domestic Scheduled Payments'],
      summary: 'Create Domestic Scheduled Payment Consents',
      successStatus: 201,
      successDescription: 'Domestic Scheduled Payment Consents Created',
    })
    .input(OBWriteDomesticScheduledConsent4Schema)
    .output(OBWriteDomesticScheduledConsentResponse5Schema),
  getDomesticScheduledPaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/domestic-scheduled-payment-consents/{ConsentId}',
      tags: ['Domestic Scheduled Payments'],
      summary: 'Get Domestic Scheduled Payment Consents',
      successDescription: 'Domestic Scheduled Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteDomesticScheduledConsentResponse5Schema),
  postDomesticScheduledPayments: oc
    .route({
      method: 'POST',
      path: '/domestic-scheduled-payments',
      tags: ['Domestic Scheduled Payments'],
      summary: 'Create Domestic Scheduled Payments',
      successStatus: 201,
      successDescription: 'Domestic Scheduled Payments Created',
    })
    .input(OBWriteDomesticScheduled2Schema)
    .output(OBWriteDomesticScheduledResponse5Schema),
  getDomesticScheduledPaymentsDomesticScheduledPaymentId: oc
    .route({
      method: 'GET',
      path: '/domestic-scheduled-payments/{DomesticScheduledPaymentId}',
      tags: ['Domestic Scheduled Payments'],
      summary: 'Get Domestic Scheduled Payments',
      successDescription: 'Domestic Scheduled Payments Read',
    })
    .input(type({ DomesticScheduledPaymentId: type('string') }))
    .output(OBWriteDomesticScheduledResponse5Schema),
  getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/domestic-scheduled-payments/{DomesticScheduledPaymentId}/payment-details',
      tags: ['Payment Details'],
      summary: 'Get Payment Details',
      successDescription: 'Payment Details Read',
    })
    .input(type({ DomesticScheduledPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postDomesticStandingOrderConsents: oc
    .route({
      method: 'POST',
      path: '/domestic-standing-order-consents',
      tags: ['Domestic Standing Orders'],
      summary: 'Create Domestic Standing Order Consents',
      successStatus: 201,
      successDescription: 'Domestic Standing Order Consents Created',
    })
    .input(OBWriteDomesticStandingOrderConsent5Schema)
    .output(OBWriteDomesticStandingOrderConsentResponse6Schema),
  getDomesticStandingOrderConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/domestic-standing-order-consents/{ConsentId}',
      tags: ['Domestic Standing Orders'],
      summary: 'Get Domestic Standing Order Consents',
      successDescription: 'Domestic Standing Order Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteDomesticStandingOrderConsentResponse6Schema),
  postDomesticStandingOrders: oc
    .route({
      method: 'POST',
      path: '/domestic-standing-orders',
      tags: ['Domestic Standing Orders'],
      summary: 'Create Domestic Standing Orders',
      successStatus: 201,
      successDescription: 'Domestic Standing Orders Created',
    })
    .input(OBWriteDomesticStandingOrder3Schema)
    .output(OBWriteDomesticStandingOrderResponse6Schema),
  getDomesticStandingOrdersDomesticStandingOrderId: oc
    .route({
      method: 'GET',
      path: '/domestic-standing-orders/{DomesticStandingOrderId}',
      tags: ['Domestic Standing Orders'],
      summary: 'Get Domestic Standing Orders',
      successDescription: 'Domestic Standing Orders Read',
    })
    .input(type({ DomesticStandingOrderId: type('string') }))
    .output(OBWriteDomesticStandingOrderResponse6Schema),
  getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/domestic-standing-orders/{DomesticStandingOrderId}/payment-details',
      tags: ['Payment Details'],
      summary: 'Get Payment Details',
      successDescription: 'Payment Details Read',
    })
    .input(type({ DomesticStandingOrderId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postFilePaymentConsents: oc
    .route({
      method: 'POST',
      path: '/file-payment-consents',
      tags: ['File Payments'],
      summary: 'Create File Payment Consents',
      successStatus: 201,
      successDescription: 'File Payment Consents Created',
    })
    .input(OBWriteFileConsent3Schema)
    .output(OBWriteFileConsentResponse4Schema),
  getFilePaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/file-payment-consents/{ConsentId}',
      tags: ['File Payments'],
      summary: 'Get File Payment Consents',
      successDescription: 'File Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteFileConsentResponse4Schema),
  getFilePaymentConsentsConsentIdFile: oc
    .route({
      method: 'GET',
      path: '/file-payment-consents/{ConsentId}/file',
      tags: ['File Payments'],
      summary: 'Get File Payment Consents',
      successDescription: 'File Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(FileSchema),
  postFilePaymentConsentsConsentIdFile: oc
    .route({
      method: 'POST',
      path: '/file-payment-consents/{ConsentId}/file',
      tags: ['File Payments'],
      summary: 'Create File Payment Consents',
      successDescription: 'File Payment Consents Created',
    })
    .input(type({ ConsentId: type('string') })),
  postFilePayments: oc
    .route({
      method: 'POST',
      path: '/file-payments',
      tags: ['File Payments'],
      summary: 'Create File Payments',
      successStatus: 201,
      successDescription: 'File Payments Created',
    })
    .input(OBWriteFile2Schema)
    .output(OBWriteFileResponse3Schema),
  getFilePaymentsFilePaymentId: oc
    .route({
      method: 'GET',
      path: '/file-payments/{FilePaymentId}',
      tags: ['File Payments'],
      summary: 'Get File Payments',
      successDescription: 'File Payments Read',
    })
    .input(type({ FilePaymentId: type('string') }))
    .output(OBWriteFileResponse3Schema),
  getFilePaymentsFilePaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/file-payments/{FilePaymentId}/payment-details',
      tags: ['Payment Details'],
      summary: 'Get Payment Details',
      successDescription: 'Payment Details Read',
    })
    .input(type({ FilePaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  getFilePaymentsFilePaymentIdReportFile: oc
    .route({
      method: 'GET',
      path: '/file-payments/{FilePaymentId}/report-file',
      tags: ['File Payments'],
      summary: 'Get File Payments',
      successDescription: 'File Payments Read',
    })
    .input(type({ FilePaymentId: type('string') }))
    .output(FileSchema),
  postInternationalPaymentConsents: oc
    .route({
      method: 'POST',
      path: '/international-payment-consents',
      tags: ['International Payments'],
      summary: 'Create International Payment Consents',
      successStatus: 201,
      successDescription: 'International Payment Consents Created',
    })
    .input(OBWriteInternationalConsent5Schema)
    .output(OBWriteInternationalConsentResponse6Schema),
  getInternationalPaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/international-payment-consents/{ConsentId}',
      tags: ['International Payments'],
      summary: 'Get International Payment Consents',
      successDescription: 'International Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteInternationalConsentResponse6Schema),
  getInternationalPaymentConsentsConsentIdFundsConfirmation: oc
    .route({
      method: 'GET',
      path: '/international-payment-consents/{ConsentId}/funds-confirmation',
      tags: ['International Payments'],
      summary: 'Get International Payment Consents Funds Confirmation',
      successDescription: 'International Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteFundsConfirmationResponse1Schema),
  postInternationalPayments: oc
    .route({
      method: 'POST',
      path: '/international-payments',
      tags: ['International Payments'],
      summary: 'Create International Payments',
      successStatus: 201,
      successDescription: 'International Payments Created',
    })
    .input(OBWriteInternational3Schema)
    .output(OBWriteInternationalResponse5Schema),
  getInternationalPaymentsInternationalPaymentId: oc
    .route({
      method: 'GET',
      path: '/international-payments/{InternationalPaymentId}',
      tags: ['International Payments'],
      summary: 'Get International Payments',
      successDescription: 'International Payments Read',
    })
    .input(type({ InternationalPaymentId: type('string') }))
    .output(OBWriteInternationalResponse5Schema),
  getInternationalPaymentsInternationalPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/international-payments/{InternationalPaymentId}/payment-details',
      tags: ['Payment Details'],
      summary: 'Get Payment Details',
      successDescription: 'Payment Details Read',
    })
    .input(type({ InternationalPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postInternationalScheduledPaymentConsents: oc
    .route({
      method: 'POST',
      path: '/international-scheduled-payment-consents',
      tags: ['International Scheduled Payments'],
      summary: 'Create International Scheduled Payment Consents',
      successStatus: 201,
      successDescription: 'International Scheduled Payment Consents Created',
    })
    .input(OBWriteInternationalScheduledConsent5Schema)
    .output(OBWriteInternationalScheduledConsentResponse6Schema),
  getInternationalScheduledPaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/international-scheduled-payment-consents/{ConsentId}',
      tags: ['International Scheduled Payments'],
      summary: 'Get International Scheduled Payment Consents',
      successDescription: 'International Scheduled Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteInternationalScheduledConsentResponse6Schema),
  getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation: oc
    .route({
      method: 'GET',
      path: '/international-scheduled-payment-consents/{ConsentId}/funds-confirmation',
      tags: ['International Scheduled Payments'],
      summary: 'Get International Scheduled Payment Consents Funds Confirmation',
      successDescription: 'International Scheduled Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteFundsConfirmationResponse1Schema),
  postInternationalScheduledPayments: oc
    .route({
      method: 'POST',
      path: '/international-scheduled-payments',
      tags: ['International Scheduled Payments'],
      summary: 'Create International Scheduled Payments',
      successStatus: 201,
      successDescription: 'International Scheduled Payments Created',
    })
    .input(OBWriteInternationalScheduled3Schema)
    .output(OBWriteInternationalScheduledResponse6Schema),
  getInternationalScheduledPaymentsInternationalScheduledPaymentId: oc
    .route({
      method: 'GET',
      path: '/international-scheduled-payments/{InternationalScheduledPaymentId}',
      tags: ['International Scheduled Payments'],
      summary: 'Get International Scheduled Payments',
      successDescription: 'International Scheduled Payments Read',
    })
    .input(type({ InternationalScheduledPaymentId: type('string') }))
    .output(OBWriteInternationalScheduledResponse6Schema),
  getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/international-scheduled-payments/{InternationalScheduledPaymentId}/payment-details',
      tags: ['Payment Details'],
      summary: 'Get Payment Details',
      successDescription: 'Payment Details Read',
    })
    .input(type({ InternationalScheduledPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postInternationalStandingOrderConsents: oc
    .route({
      method: 'POST',
      path: '/international-standing-order-consents',
      tags: ['International Standing Orders'],
      summary: 'Create International Standing Order Consents',
      successStatus: 201,
      successDescription: 'International Standing Order Consents Created',
    })
    .input(OBWriteInternationalStandingOrderConsent6Schema)
    .output(OBWriteInternationalStandingOrderConsentResponse7Schema),
  getInternationalStandingOrderConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/international-standing-order-consents/{ConsentId}',
      tags: ['International Standing Orders'],
      summary: 'Get International Standing Order Consents',
      successDescription: 'International Standing Order Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteInternationalStandingOrderConsentResponse7Schema),
  postInternationalStandingOrders: oc
    .route({
      method: 'POST',
      path: '/international-standing-orders',
      tags: ['International Standing Orders'],
      summary: 'Create International Standing Orders',
      successStatus: 201,
      successDescription: 'International Standing Orders Created',
    })
    .input(OBWriteInternationalStandingOrder4Schema)
    .output(OBWriteInternationalStandingOrderResponse7Schema),
  getInternationalStandingOrdersInternationalStandingOrderPaymentId: oc
    .route({
      method: 'GET',
      path: '/international-standing-orders/{InternationalStandingOrderPaymentId}',
      tags: ['International Standing Orders'],
      summary: 'Get International Standing Orders',
      successDescription: 'International Standing Orders Read',
    })
    .input(type({ InternationalStandingOrderPaymentId: type('string') }))
    .output(OBWriteInternationalStandingOrderResponse7Schema),
  getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/international-standing-orders/{InternationalStandingOrderPaymentId}/payment-details',
      tags: ['Payment Details'],
      summary: 'Get Payment Details',
      successDescription: 'Payment Details Read',
    })
    .input(type({ InternationalStandingOrderPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
}
