# API Flow Explanation

This documentation explains how data traverses the AdMitra system.

## 1. Outbound Call Flow
1. **Trigger**: An admissions officer clicks "AI Call" in the React dashboard.
2. **Request**: `POST /api/ringg/start-call` is sent to the Express backend with Lead details.
3. **External Sync**: The Backend fires a `POST` to the Ringg AI `calling/outbound/individual` API using the `RINGG_AGENT_ID` and `from_number_id`.
4. **Execution**: Ringg dials the prospect's real-world mobile number.

## 2. Inbound Data Webhook Flow
1. **Trigger**: An AI voice call completes (either outbound or inbound).
2. **Request**: Ringg AI fires an automated webhook payload to `/api/ringg/webhook`.
3. **Processing**: Backend parses the transcript, runs secondary intent-classification, extracts actionable signals (e.g. course interest: "warm"), and logs duration.
4. **Persistence**: Call data is serialized into `database.json` and the status of the lead is upgraded (e.g., to "HOT").
