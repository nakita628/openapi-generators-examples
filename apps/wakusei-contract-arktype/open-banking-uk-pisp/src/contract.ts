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
      tags: ['Domestic Payment Consents'],
      summary: 'Create a Domestic Payment Consent',
      description: 'Enables a PISP to register an intent to initiate a Domestic Payment.',
      successStatus: 201,
      successDescription: 'Domestic Payment Consents Created',
    })
    .input(OBWriteDomesticConsent4Schema)
    .output(OBWriteDomesticConsentResponse5Schema),
  getDomesticPaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/domestic-payment-consents/{ConsentId}',
      tags: ['Domestic Payment Consents'],
      summary: 'Get a Domestic Payment Consent',
      description:
        'Enables a PISP to retrieve the status of an intent to initiate a Domestic Payment.',
      successDescription: 'Domestic Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteDomesticConsentResponse5Schema),
  getDomesticPaymentConsentsConsentIdFundsConfirmation: oc
    .route({
      method: 'GET',
      path: '/domestic-payment-consents/{ConsentId}/funds-confirmation',
      tags: ['Domestic Payment Consents'],
      summary: 'Confirm availability of funds for a Domestic Payment',
      description:
        'Enables a PISP to check whether a PSU has sufficient available funds for a Domestic Payment.',
      successDescription: 'Domestic Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteFundsConfirmationResponse1Schema),
  postDomesticPayments: oc
    .route({
      method: 'POST',
      path: '/domestic-payments',
      tags: ['Domestic Payments'],
      summary: 'Initiate a Domestic Payment',
      description: 'Enables a PISP to initiate an already PSU-approved Domestic Payment.',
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
      summary: 'Get a Domestic Payment',
      description: 'Enables a PISP to retrieve the status of a Domestic Payment.',
      successDescription: 'Domestic Payments Read',
    })
    .input(type({ DomesticPaymentId: type('string') }))
    .output(OBWriteDomesticResponse5Schema),
  getDomesticPaymentsDomesticPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/domestic-payments/{DomesticPaymentId}/payment-details',
      tags: ['Domestic Payments'],
      summary: 'Get details of a Domestic Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of a Domestic Payment.',
      successDescription: 'Payment Details Read',
    })
    .input(type({ DomesticPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postDomesticScheduledPaymentConsents: oc
    .route({
      method: 'POST',
      path: '/domestic-scheduled-payment-consents',
      tags: ['Domestic Scheduled Payment Consents'],
      summary: 'Create a Domestic Scheduled Payment Consent',
      description: 'Enables a PISP to register an intent to initiate a Domestic Scheduled Payment.',
      successStatus: 201,
      successDescription: 'Domestic Scheduled Payment Consents Created',
    })
    .input(OBWriteDomesticScheduledConsent4Schema)
    .output(OBWriteDomesticScheduledConsentResponse5Schema),
  getDomesticScheduledPaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/domestic-scheduled-payment-consents/{ConsentId}',
      tags: ['Domestic Scheduled Payment Consents'],
      summary: 'Get a Domestic Scheduled Payment Consent',
      description:
        'Enables a PISP to retrieve the status of an intent to initiate a Domestic Scheduled Payment.',
      successDescription: 'Domestic Scheduled Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteDomesticScheduledConsentResponse5Schema),
  postDomesticScheduledPayments: oc
    .route({
      method: 'POST',
      path: '/domestic-scheduled-payments',
      tags: ['Domestic Scheduled Payments'],
      summary: 'Initiate a Domestic Scheduled Payment',
      description: 'Enables a PISP to initiate an already PSU-approved Domestic Scheduled Payment.',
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
      summary: 'Get a Domestic Scheduled Payment',
      description: 'Enables a PISP to retrieve the status of a Domestic Scheduled Payment.',
      successDescription: 'Domestic Scheduled Payments Read',
    })
    .input(type({ DomesticScheduledPaymentId: type('string') }))
    .output(OBWriteDomesticScheduledResponse5Schema),
  getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/domestic-scheduled-payments/{DomesticScheduledPaymentId}/payment-details',
      tags: ['Domestic Scheduled Payments'],
      summary: 'Get details of a Domestic Scheduled Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of a Domestic Scheduled Payment.',
      successDescription: 'Payment Details Read',
    })
    .input(type({ DomesticScheduledPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postDomesticStandingOrderConsents: oc
    .route({
      method: 'POST',
      path: '/domestic-standing-order-consents',
      tags: ['Domestic Standing Order Consents'],
      summary: 'Create a Domestic Standing Order Consent',
      description:
        'Enables a PISP to register an intent to initiate a Domestic Standing Order arrangement.',
      successStatus: 201,
      successDescription: 'Domestic Standing Order Consents Created',
    })
    .input(OBWriteDomesticStandingOrderConsent5Schema)
    .output(OBWriteDomesticStandingOrderConsentResponse6Schema),
  getDomesticStandingOrderConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/domestic-standing-order-consents/{ConsentId}',
      tags: ['Domestic Standing Order Consents'],
      summary: 'Get a Domestic Standing Order Consent',
      description:
        'Enables a PISP to retrieve the status of an intent to initiate a Domestic Standing Order arrangement.',
      successDescription: 'Domestic Standing Order Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteDomesticStandingOrderConsentResponse6Schema),
  postDomesticStandingOrders: oc
    .route({
      method: 'POST',
      path: '/domestic-standing-orders',
      tags: ['Domestic Standing Orders'],
      summary: 'Submit a Domestic Standing Order',
      description:
        'Enables a PISP to submit a Domestic Standing Order payment under an already PSU-approved Domestic Standing Order arrangement.',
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
      summary: 'Get a Domestic Standing Order',
      description: 'Enables a PISP to retrieve the status of a Domestic Standing Order payment.',
      successDescription: 'Domestic Standing Orders Read',
    })
    .input(type({ DomesticStandingOrderId: type('string') }))
    .output(OBWriteDomesticStandingOrderResponse6Schema),
  getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/domestic-standing-orders/{DomesticStandingOrderId}/payment-details',
      tags: ['Domestic Standing Orders'],
      summary: 'Get details of a Domestic Standing Order Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of a Domestic Standing Order payment.',
      successDescription: 'Payment Details Read',
    })
    .input(type({ DomesticStandingOrderId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postFilePaymentConsents: oc
    .route({
      method: 'POST',
      path: '/file-payment-consents',
      tags: ['File Payment Consents'],
      summary: 'Create a File Payment Consent',
      description: 'Enables a PISP to register an intent to initiate a File Payment.',
      successStatus: 201,
      successDescription: 'File Payment Consents Created',
    })
    .input(OBWriteFileConsent3Schema)
    .output(OBWriteFileConsentResponse4Schema),
  getFilePaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/file-payment-consents/{ConsentId}',
      tags: ['File Payment Consents'],
      summary: 'Get a File Payment Consent',
      description: 'Enables a PISP to retrieve the status of an intent to initiate a File Payment.',
      successDescription: 'File Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteFileConsentResponse4Schema),
  getFilePaymentConsentsConsentIdFile: oc
    .route({
      method: 'GET',
      path: '/file-payment-consents/{ConsentId}/file',
      tags: ['File Payment Consents'],
      summary: "Get a File Payment Consent's Uploaded File",
      description: 'Enables a PISP to download a file that has been previously uploaded.',
      successDescription:
        'File Payment Consents Read\n\nASPSP will specify all available content types.\n',
    })
    .input(type({ ConsentId: type('string') }))
    .output(FileSchema),
  postFilePaymentConsentsConsentIdFile: oc
    .route({
      method: 'POST',
      path: '/file-payment-consents/{ConsentId}/file',
      tags: ['File Payment Consents'],
      summary: 'Upload a File for a ConsentId',
      description:
        'Enables a PISP to upload a file of payments to the ASPSP for PSU to authenticate.',
      successDescription: 'File Payment Consents Created',
    })
    .input(type({ ConsentId: type('string') })),
  postFilePayments: oc
    .route({
      method: 'POST',
      path: '/file-payments',
      tags: ['File Payments'],
      summary: 'Submit a File Payment',
      description:
        'Enables a PISP to instruct the ASPSP to start processing the payments within the file.',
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
      summary: 'Get a File Payment by FilePaymentId',
      description: 'Enables a PISP to retrieve the status of a file payment.',
      successDescription: 'File Payments Read',
    })
    .input(type({ FilePaymentId: type('string') }))
    .output(OBWriteFileResponse3Schema),
  getFilePaymentsFilePaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/file-payments/{FilePaymentId}/payment-details',
      tags: ['File Payments'],
      summary: 'Get payment details for a File Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of payments within a File.',
      successDescription: 'Payment Details Read',
    })
    .input(type({ FilePaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  getFilePaymentsFilePaymentIdReportFile: oc
    .route({
      method: 'GET',
      path: '/file-payments/{FilePaymentId}/report-file',
      tags: ['File Payments'],
      summary: "Get a File Payment's Report File",
      description: 'Enables a PISP to download a payment report file from an ASPSP.',
      successDescription: 'File Payments Read\n\nASPSP will specify all available content types\n',
    })
    .input(type({ FilePaymentId: type('string') }))
    .output(FileSchema),
  postInternationalPaymentConsents: oc
    .route({
      method: 'POST',
      path: '/international-payment-consents',
      tags: ['International Payment Consents'],
      summary: 'Create an International Payment Consent',
      description: 'Enables a PISP to register an intent to initiate an International Payment.',
      successStatus: 201,
      successDescription: 'International Payment Consents Created',
    })
    .input(OBWriteInternationalConsent5Schema)
    .output(OBWriteInternationalConsentResponse6Schema),
  getInternationalPaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/international-payment-consents/{ConsentId}',
      tags: ['International Payment Consents'],
      summary: 'Get an International Payment Consent',
      description:
        'Enables a PISP to retrieve the status of an intent to initiate an International Payment.',
      successDescription: 'International Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteInternationalConsentResponse6Schema),
  getInternationalPaymentConsentsConsentIdFundsConfirmation: oc
    .route({
      method: 'GET',
      path: '/international-payment-consents/{ConsentId}/funds-confirmation',
      tags: ['International Payment Consents'],
      summary: 'Confirm Funds Availability for an International Payment',
      description:
        'Enables a PISP to check whether a PSU has sufficient available funds for an International Payment.',
      successDescription: 'International Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteFundsConfirmationResponse1Schema),
  postInternationalPayments: oc
    .route({
      method: 'POST',
      path: '/international-payments',
      tags: ['International Payments'],
      summary: 'Initiate an International Payment',
      description: 'Enables a PISP to initiate an already PSU-approved International Payment.',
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
      summary: 'Get an International Payment',
      description: 'Enables a PISP to retrieve the status of an International Payment.',
      successDescription: 'International Payments Read',
    })
    .input(type({ InternationalPaymentId: type('string') }))
    .output(OBWriteInternationalResponse5Schema),
  getInternationalPaymentsInternationalPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/international-payments/{InternationalPaymentId}/payment-details',
      tags: ['International Payments'],
      summary: 'Get details of an International Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of an International Payment.',
      successDescription: 'Payment Details Read',
    })
    .input(type({ InternationalPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postInternationalScheduledPaymentConsents: oc
    .route({
      method: 'POST',
      path: '/international-scheduled-payment-consents',
      tags: ['International Scheduled Payments Consents'],
      summary: 'Create an International Scheduled Payment Consent',
      description:
        'Enables a PISP to register an intent to initiate an International Scheduled Payment.',
      successStatus: 201,
      successDescription: 'International Scheduled Payment Consents Created',
    })
    .input(OBWriteInternationalScheduledConsent5Schema)
    .output(OBWriteInternationalScheduledConsentResponse6Schema),
  getInternationalScheduledPaymentConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/international-scheduled-payment-consents/{ConsentId}',
      tags: ['International Scheduled Payments Consents'],
      summary: 'Get an International Scheduled Payment Consent',
      description:
        'Enables a PISP to retrieve the status of an intent to initiate an International Scheduled Payment.',
      successDescription: 'International Scheduled Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteInternationalScheduledConsentResponse6Schema),
  getInternationalScheduledPaymentConsentsConsentIdFundsConfirmation: oc
    .route({
      method: 'GET',
      path: '/international-scheduled-payment-consents/{ConsentId}/funds-confirmation',
      tags: ['International Scheduled Payments Consents'],
      summary: 'Confirm Funds Availability for an International Scheduled Payment',
      description:
        'Enables a PISP to check whether a PSU has sufficient available funds for an International Scheduled Payment.',
      successDescription: 'International Scheduled Payment Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteFundsConfirmationResponse1Schema),
  postInternationalScheduledPayments: oc
    .route({
      method: 'POST',
      path: '/international-scheduled-payments',
      tags: ['International Scheduled Payments'],
      summary: 'Initiate an International Scheduled Payment',
      description:
        'Enables a PISP to initiate an already PSU-approved International Scheduled Payment.',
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
      summary: 'Get an International Scheduled Payment',
      description: 'Enables a PISP to retrieve the status of an International Scheduled Payment.',
      successDescription: 'International Scheduled Payments Read',
    })
    .input(type({ InternationalScheduledPaymentId: type('string') }))
    .output(OBWriteInternationalScheduledResponse6Schema),
  getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/international-scheduled-payments/{InternationalScheduledPaymentId}/payment-details',
      tags: ['International Scheduled Payments'],
      summary: 'Get details of an International Scheduled Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of an International Scheduled Payment.',
      successDescription: 'Payment Details Read',
    })
    .input(type({ InternationalScheduledPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
  postInternationalStandingOrderConsents: oc
    .route({
      method: 'POST',
      path: '/international-standing-order-consents',
      tags: ['International Standing Orders Consents'],
      summary: 'Create an International Standing Order Consent',
      description:
        'Enables a PISP to register an intent to initiate an International Standing Order arrangement.',
      successStatus: 201,
      successDescription: 'International Standing Order Consents Created',
    })
    .input(OBWriteInternationalStandingOrderConsent6Schema)
    .output(OBWriteInternationalStandingOrderConsentResponse7Schema),
  getInternationalStandingOrderConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/international-standing-order-consents/{ConsentId}',
      tags: ['International Standing Orders Consents'],
      summary: 'Get an International Standing Order Consent',
      description:
        'Enables a PISP to retrieve the status of an intent to initiate an International Standing Order arrangement.',
      successDescription: 'International Standing Order Consents Read',
    })
    .input(type({ ConsentId: type('string') }))
    .output(OBWriteInternationalStandingOrderConsentResponse7Schema),
  postInternationalStandingOrders: oc
    .route({
      method: 'POST',
      path: '/international-standing-orders',
      tags: ['International Standing Orders'],
      summary: 'Submit an International Standing Order',
      description:
        'Enables a PISP to submit an International Standing Order payment under an already PSU-approved International Standing Order arrangement.',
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
      summary: 'Get an International Standing Order',
      description:
        'Enables a PISP to retrieve the status of an International Standing Order payment.',
      successDescription: 'International Standing Orders Read',
    })
    .input(type({ InternationalStandingOrderPaymentId: type('string') }))
    .output(OBWriteInternationalStandingOrderResponse7Schema),
  getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails: oc
    .route({
      method: 'GET',
      path: '/international-standing-orders/{InternationalStandingOrderPaymentId}/payment-details',
      tags: ['International Standing Orders'],
      summary: 'Get details of an International Standing Order Payment',
      description:
        'Enables a PISP to retrieve detailed information on the status of an International Standing Order payment.',
      successDescription: 'Payment Details Read',
    })
    .input(type({ InternationalStandingOrderPaymentId: type('string') }))
    .output(OBWritePaymentDetailsResponse1Schema),
}
