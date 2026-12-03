import { oc } from '@orpc/contract'
import {
  AbortRequestSchema,
  AbortResponseSchema,
  AdminRequestSchema,
  AdminResponseSchema,
  BalanceInquiryRequestSchema,
  BalanceInquiryResponseSchema,
  CardAcquisitionRequestSchema,
  CardAcquisitionResponseSchema,
  DiagnosisRequestSchema,
  DiagnosisResponseSchema,
  DisplayRequestSchema,
  DisplayResponseSchema,
  EnableServiceRequestSchema,
  EnableServiceResponseSchema,
  GetTotalsRequestSchema,
  GetTotalsResponseSchema,
  InputRequestSchema,
  InputResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  LogoutRequestSchema,
  LogoutResponseSchema,
  PaymentRequestSchema,
  PaymentResponseSchema,
  PrintRequestSchema,
  PrintResponseSchema,
  ReconciliationRequestSchema,
  ReconciliationResponseSchema,
  ReversalRequestSchema,
  ReversalResponseSchema,
  StoredValueRequestSchema,
  StoredValueResponseSchema,
  TransactionStatusRequestSchema,
  TransactionStatusResponseSchema,
} from './components'

export const contract = {
  postLogin: oc
    .route({
      method: 'POST',
      path: '/login',
      summary: 'Login Request',
      description:
        'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
      successDescription:
        'It conveys Information related to the Login to process.\nContent of the Login Response message.',
    })
    .input(LoginRequestSchema)
    .output(LoginResponseSchema),
  postLogout: oc
    .route({
      method: 'POST',
      path: '/logout',
      summary: 'Logout Request',
      description: 'Empty.\nContent of the Logout Request message.',
      successDescription:
        'It conveys the result of the Logout.\nContent of the Logout Response message.',
    })
    .input(LogoutRequestSchema)
    .output(LogoutResponseSchema),
  postEnableservice: oc
    .route({
      method: 'POST',
      path: '/enableservice',
      summary: 'EnableService Request',
      description:
        'It conveys the services that will be enabled for the POI Terminal without the request of the Sale System, and a possible invitation for the Customer to start the services.\nContent of the Enable Service Request message.',
      successDescription:
        'It conveys the result of the Enable Service processing.\nContent of the Enable Service Response message.',
    })
    .input(EnableServiceRequestSchema)
    .output(EnableServiceResponseSchema),
  postAdmin: oc
    .route({
      method: 'POST',
      path: '/admin',
      summary: 'Admin Request',
      description: 'Empty.\nContent of the Custom Admin Request message.',
      successDescription:
        'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
    })
    .input(AdminRequestSchema)
    .output(AdminResponseSchema),
  postPayment: oc
    .route({
      method: 'POST',
      path: '/payment',
      summary: 'Payment Request',
      description:
        'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
      successDescription:
        'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
    })
    .input(PaymentRequestSchema)
    .output(PaymentResponseSchema),
  postCardacquisition: oc
    .route({
      method: 'POST',
      path: '/cardacquisition',
      summary: 'CardAcquisition Request',
      description:
        'It conveys Information related to the payment and loyalty cards to read and analyse. This message pair is usually followed by a message pair (e.g. payment or loyalty) which refers to this Card Acquisition message pair.\nContent of the Card Acquisition Request message.',
      successDescription:
        'It conveys Information related to the payment and loyalty cards read and processed by the POI System and entered by the Customer.\nContent of the Card Acquisition Response message.',
    })
    .input(CardAcquisitionRequestSchema)
    .output(CardAcquisitionResponseSchema),
  postStoredvalue: oc
    .route({
      method: 'POST',
      path: '/storedvalue',
      summary: 'StoredValue Request',
      description:
        'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
      successDescription:
        'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
    })
    .input(StoredValueRequestSchema)
    .output(StoredValueResponseSchema),
  postReversal: oc
    .route({
      method: 'POST',
      path: '/reversal',
      summary: 'Reversal Request',
      description:
        'It conveys Information related to the reversal of a previous payment or a loyalty transaction.\nContent of the Reversal Request message.',
      successDescription:
        'It conveys Information related to the reversal processed by the POI System.\nContent of the Reversal Response message.',
    })
    .input(ReversalRequestSchema)
    .output(ReversalResponseSchema),
  postReconciliation: oc
    .route({
      method: 'POST',
      path: '/reconciliation',
      summary: 'Reconciliation Request',
      description:
        'Content of the Reconciliation Request message.\nIt conveys Information related to the Reconciliation requested by the Sale System.',
      successDescription:
        'It conveys Information related to the Reconciliation transaction processed by the POI System.\nContent of the Reconciliation Response message.',
    })
    .input(ReconciliationRequestSchema)
    .output(ReconciliationResponseSchema),
  postGettotals: oc
    .route({
      method: 'POST',
      path: '/gettotals',
      summary: 'GetTotals Request',
      description:
        'It conveys information from the Sale System related to the scope and the format of the totals to be computed by the POI System.\nContent of the Get Totals Request message.',
      successDescription:
        'Content of the Reconciliation Response message.\nIt conveys Information related to the Reconciliation transaction processed by the POI System.',
    })
    .input(GetTotalsRequestSchema)
    .output(GetTotalsResponseSchema),
  postBalanceinquiry: oc
    .route({
      method: 'POST',
      path: '/balanceinquiry',
      summary: 'BalanceInquiry Request',
      description:
        'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
      successDescription:
        'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
    })
    .input(BalanceInquiryRequestSchema)
    .output(BalanceInquiryResponseSchema),
  postTransactionstatus: oc
    .route({
      method: 'POST',
      path: '/transactionstatus',
      summary: 'TransactionStatus Request',
      description:
        'Content of the TransactionStatus Request message.\nIt conveys Information requested for status of the last or current Payment, Loyalty or Reversal transaction.',
      successDescription:
        'Content of the TransactionStatus Response message.\nIt conveys Information related to the status of the last or current Payment, Loyalty or Reversal transaction.',
    })
    .input(TransactionStatusRequestSchema)
    .output(TransactionStatusResponseSchema),
  postAbort: oc
    .route({
      method: 'POST',
      path: '/abort',
      summary: 'Abort Request',
      description:
        'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
      successDescription:
        'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
    })
    .input(AbortRequestSchema)
    .output(AbortResponseSchema),
  postDiagnosis: oc
    .route({
      method: 'POST',
      path: '/diagnosis',
      summary: 'Diagnosis Request',
      description:
        'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
      successDescription:
        'It conveys the result of the requested diagnosis and a possible message to display on a logical device.\nContent of the Diagnosis Response message.',
    })
    .input(DiagnosisRequestSchema)
    .output(DiagnosisResponseSchema),
  postDisplay: oc
    .route({
      method: 'POST',
      path: '/display',
      summary: 'Display Request',
      description:
        'It conveys the data to display and the way to process the display. It contains the complete content to display. It might contain an operation (the DisplayOutput element) per Display Device type.\nContent of the Display Request message.',
      successDescription:
        'It conveys the result of the display, parallel to the message request, except if response not required and absent.\nContent of the Display Response message.',
    })
    .input(DisplayRequestSchema)
    .output(DisplayResponseSchema),
  postInput: oc
    .route({
      method: 'POST',
      path: '/input',
      summary: 'Input Request',
      description:
        'Content of the `InputRequest` message. It conveys the data to display and how to process it. In addition to the display on the Input Device, it might contain an operation (the `DisplayOutput` element) per Display Device type.',
      successDescription:
        'It conveys the result of the input or the result of the outputs, parallel to the message request, except if response not required and absent.\nContent of the Input Response message.',
    })
    .input(InputRequestSchema)
    .output(InputResponseSchema),
  postPrint: oc
    .route({
      method: 'POST',
      path: '/print',
      summary: 'Print Request',
      description:
        'Content of the Print Request message.\nIt conveys the complete data to print and how to process the print.',
      successDescription:
        'It conveys the result of the print, parallel to the message request, except if response not required and absent.\nContent of the Print Response message.',
    })
    .input(PrintRequestSchema)
    .output(PrintResponseSchema),
}
