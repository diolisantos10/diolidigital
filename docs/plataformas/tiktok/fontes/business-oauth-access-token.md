---
titulo: "Marketing API — /oauth2/access_token/ (troca de auth_code por access token de anunciante)"
url: https://business-api.tiktok.com/portal/docs?id=1739965703387137
capturado_em: 2026-12-30
hash: 1f94869326098c8b
---

> Documento oficial capturado da plataforma. A fonte é a URL acima;
> este arquivo é a cópia de trabalho da biblioteca. Não edite à mão.

Starting January 1, 2027, /campaign/create/ , /campaign/copy/task/create/, /adgroup/create/, /ad/create/, and /ad/aco/create/ will no longer support creating or copying non-Search Legacy Manual Flow campaigns, or creating ad groups or ads under them, for Sales, App Promotion, and Lead Generation objectives. Please migrate affected workflows to the Upgraded Smart+ APIs as soon as possible.
TikTok Social MCP connects AI agents to TikTok’s organic capabilities, helping brands streamline community management and turn social insights into better content decisions. Try out！
About the Guide
Overview
Versioning
Timelines
V1.3 updates
Migrate to v1.3
Migrate Campaign Management APIs
What's New
Breaking changes and deprecation timeline
Get Started
Concepts
Account structure
Step-by-step workflow
Create a TikTok for Business account
Register as a developer
Create a developer app
Authorization
TikTok account holder redirect URL configuration
Authentication
Rate limits
App permissions
(Deprecated) Sandbox accounts
Postman collection
Estimated integration time
Need support
TikTok for Business MCP Server
How to connect a ready-made agent to TikTok for Business MCP Server
How to connect Claude to TikTok for Business MCP Server
Unavailable tools in the TikTok for Business MCP Server on Claude Connector Directory
How to connect ChatGPT to TikTok for Business MCP Server
How to connect Cursor to TikTok for Business MCP Server
How to connect a custom agent to TikTok for Business MCP Server
Authenticate TikTok for Business MCP Server requests with an API access token in a custom agent
Optimize tool usage in a custom agent
Available tools in TikTok for Business MCP Server
Test creatives using the creative testing agent
TikTok for Business MCP Server changelog
Academy & Webinar
TikTok Social MCP Server
How to connect a ready-made agent to TikTok Social MCP Server as an advertiser
How to connect a custom agent to TikTok Social MCP Server as a developer
Authenticate TikTok Social MCP Server requests with an API access token in a custom agent
Available tools in TikTok Social MCP Server
Skill and MCP management
Get started with Skill management
Upload and publish Skills
Manage published Skills
Troubleshoot Skill issues
Get started with MCP server management
Register MCP servers
Manage published MCP servers
Troubleshoot MCP server issues
FAQs
Use Cases
Audience integration
Campaign creation
Create Traffic ads
Optimize Destination Visit in Traffic ads
Create Community Interaction ads
Create App Pre-Registration ads
Create Lead Generation ads
Create a Lead Generation ad with optimization location as Instant Form
Create a Lead Generation ad with optimization location as Website
Create Automotive Ads for Inventory
Create Automotive Ads for Models
Create a Lead Generation ad with optimization location as TikTok direct messages
Create a Lead Generation ad with optimization location as instant messaging apps
Create a Lead Generation ad with optimization location as phone call
Create Website Conversions ads
Create Shopping Ads
Migrate to GMV Max Campaigns
Create Video Shopping Ads
Create Catalog Ads
Configure destination and deeplink settings for website-promoting Video Shopping Ads
Optimize Landing page view in Video Shopping Ads
Optimize Destination visit in Video Shopping Ads
(To-be-deprecated) Create Video Shopping Ads with products from TikTok Commerce
Create Video Shopping Ads with products from Showcase
Create Live Shopping Ads
(To-be-deprecated) Create Product Shopping Ads
Migrate to Video Shopping Ads
(To be deprecated)Create Catalog Listing Ads
Set up Reach & Frequency campaigns
Create GMV Max Campaigns
Create Product GMV Max Campaigns
Create LIVE GMV Max Campaigns
(To be deprecated) Create a Legacy Smart+ Campaign
(To be deprecated) Create Legacy Smart+ Lead Generation Campaigns
(To be deprecated) Create Legacy Smart+ Web Campaigns
(To be deprecated) Create Legacy Smart+ App Campaigns
Create an Upgraded Smart+ Campaign
Create Upgraded Smart+ App Campaigns
Create an Upgraded Smart+ non-DC App Campaign
Create an Upgraded Smart+ DC App Campaign
Create Upgraded Smart+ App O2O Catalog Ads
Create Upgraded Smart+ non-DC App O2O Catalog Ads
Create Upgraded Smart+ DC App O2O Catalog Ads
Create Upgraded Smart+ App Travel Catalog Ads
Create Upgraded Smart+ TikTok Growth Max campaigns
Create an Upgraded Smart+ TikTok Growth Max: Mini Games campaign
Create an Upgraded Smart+ TikTok Growth Max: Mini Dramas campaign
Create an Upgraded Smart+ TikTok Growth Max: Drama Series campaign
Create Upgraded Smart+ Web Campaigns
Create a regular Upgraded Smart+ Web Campaign
Create Upgraded Smart+ E-commerce Catalog Ads for Web
Create Upgraded Smart+ Travel Ads
Create Upgraded Smart+ Streaming Ads
Create Upgraded Smart+ Mini Series Catalog Ads
Create Upgraded Smart+ Web Generic Catalog Ads
Create Upgraded Smart+ Lead Generation Campaigns
Create an Upgraded Smart+ Lead Generation Campaign with Location as Instant Form
Create an Upgraded Smart+ Lead Generation Campaign with Location as Website
Create an Upgraded Smart+ Lead Generation Campaign with optimization location as TikTok direct messages
Create an Upgraded Smart+ Lead Generation Campaign with optimization location as instant messaging apps
Create an Upgraded Smart+ Lead Generation Campaign with optimization location as phone call
Create an Upgraded Smart+ Lead Generation Campaign with multiple location selection
Create Upgraded Smart+ Automotive Ads
Create Upgraded Smart+ Automotive Ads for Inventory
Create Upgraded Smart+ Automotive Ads for Models
Create Upgraded Smart+ Lead Generic Catalog Ads
Create Upgraded Smart+ Catalog Ads for App
Create Upgraded Smart+ Ads with Website and App Optimization
Create Upgraded Smart+ Catalog Ads with Website and App Optimization
Create Upgraded Smart+ Non-Catalog Ads with Website and App Optimization
Create Upgraded Smart+ Search Ads Campaigns
Create an Upgraded Smart+ App Promotion Search Ads Campaign
Create an Upgraded Smart+ non-DC App Search Ads Campaign
Create an Upgraded Smart+ DC App Search Ads Campaign
Create an Upgraded Smart+ Lead Generation Search Ads Campaign
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as Instant Form
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as Website
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as TikTok direct messages
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as instant messaging apps
Create an Upgraded Smart+ Lead Generation Search Ads Campaign with optimization location as phone call
Create Upgraded Smart+ Automotive Search Ads
Create Upgraded Smart+ Automotive Search Ads for Inventory
Create Upgraded Smart+ Automotive Search Ads for Models
Create an Upgraded Smart+ Sales Search Ads Campaign
Create an Upgraded Smart+ Search Ads Campaign for Web
Create an Upgraded Smart+ Non-Catalog Search Ads Campaign for Web
Create an Upgraded Smart+ E-commerce Search Ads Campaign for Web
Create an Upgraded Smart+ Travel Search Ads Campaign for Web
Create an Upgraded Smart+ Streaming Search Ads Campaign for Web
Create an Upgraded Smart+ Catalog Search Ads Campaign for App
Create an Upgraded Smart+ E-commerce Search Ads Campaign for App
Create an Upgraded Smart+ Travel Search Ads Campaign for App
Create an Upgraded Smart+ Streaming Search Ads Campaign for App
Create an Upgraded Smart+ Search Ads Campaign for Website and App
Create an Upgraded Smart+ Non-Catalog Search Ads Campaign for Website and App
Create an Upgraded Smart+ Catalog Search Ads Campaign for Website and App
Create Upgraded Smart+ TikTok Ad Network-only Carousel Ads
Create Search Ads
Create Manual Search Ads Campaigns
Create ads with Website and App Optimization
Create Manual Catalog Ads with Website and App Optimization
Create Manual Non-Catalog Ads with Website and App Optimization
Create Smart+ Catalog Ads with Website and App Optimization
Create single image ads
Create Carousel Ads
Create Spark Ads
Migrate to Spark Ads
Create Advanced Dedicated Campaigns
(Deprecated) Create Collection ads
(Deprecated) Create Dynamic Showcase Ads
(Deprecated) Create Dynamic Showcase Ads
Lead generation
Obtain leads as advertisers
Export leads and postback CRM events
Reporting
Webhook subscription
Subscribe to TikTok account Webhook events via Webhooks API
Subscribe to mentions via Webhooks API
Subscribe to Business Messaging Webhook events via Webhooks API
Subscribe to ad account Webhook events via Subscription API
Media Mix Modeling data request
Marketing API
Overview
Get started
Authorization
FAQs
Authentication
FAQs
Business Center
Overview
Guides
BC creation
Members and partners
Assets
Assets
Organization Account
Verify your Business Center account or ad account on TikTok
Asset Groups
Finance
Manage the balance allocation of Business Centers
Manage Payment Portfolios
Reporting
FAQs
API reference
Creatives
Overview
Guides
Creative assets
Upload videos, images and music
Upload playables
Instant pages
Call-to-action texts
Interactive Add-ons
Cards
Stickers
Premium Add-ons
End cards
Use end cards in TikTok Ad Network ads
Include disclaimers in ads
Creative tools
Instant Page Editor SDK
Ads preview
(Deprecated) Dynamic Scene
CTA recommendations
Smart Fix
(Deprecated) Smart Video Soundtrack, Smart Video, and Quick Optimization
Creative Fatigue Detection
Obtain pre-review results for your creatives
Creative reports
Creative basic reports
Video Insights reports
Creative insights
API reference
Catalog Management
Overview
Guides
Mapping between Catalog Management features in Catalog Manager and API configurations
Create catalogs and add products
Upload products to different catalog types via JSON schema
Product image requirements
Product set operators and fields
Create a generic catalog
Generic catalog CSV feed parameters
Create an online-to-offline catalog
O2O catalog CSV feed parameters
Create a multi-country catalog
E-commerce catalog CSV country feed parameters
Hotel catalog CSV country feed parameters
Flight catalog CSV country feed parameters
Destination catalog CSV country feed parameters
Troubleshoot catalogs with diagnostics
Mapping between Catalog Diagnostics features in Catalog Manager and API configurations
Obtain Catalog Product Insights
Mapping between Catalog Product Insights features in Catalog Manager and API configurations
Upload catalog videos to associate with catalog products
(Deprecated) Create catalog videos using custom templates
(Deprecated) Create a video package
(Deprecated) Layer naming guidelines
Manage catalogs in a Business Center
Use catalogs when creating Shopping Ads
API reference
TikTok Store
Overview
Guides
API reference
Campaign Management
Overview
Ads structure
Guides
Mapping between campaign features in TikTok Ads Manager and API configurations
Campaign
Upgraded Smart+ Campaign
Retrieve data for Upgrade Smart+, Smart+, and Manual Campaigns
FAQs
Compatibility changes for Upgraded Smart+ Campaigns
Copy an Upgraded Smart+ Campaign
Advertising objective
App promotion
Website conversions
Sales
Upgrade from Product Sales or Website Conversions to the Sales objective
Reach & Frequency
About Reach & Frequency
Create a Reach & Frequency campaign
Manage a Reach & Frequency campaign
API reference
TopView
Dedicated Campaign
Dedicated Campaign quota limits
Super Split Test
Use split tests
Budget
Campaign Budget Optimization
Budget verification ratio and value range for each currency
Promote campaign
Realtime API
Customer Lifecycle Strategy
Create a Manual Campaign
Copy a Manual Campaign
(To be deprecated) Legacy Smart+ Campaign
Ad group
Create an ad group
Placements
Automatic Search Placement
Targeting
Audience targeting
Smart Targeting
Enable Smart Targeting for your ad groups
Contextual targeting
Brand safety
Conversion events
Bidding
Value-Based Optimization
Enable Value-Based Optimization in Manual Campaigns
Enable Value-Based Optimization in Smart+ Campaigns
Bidding limits
Attribution window and event count
Supported secondary statuses for a primary status
Estimated Delivery Results
Get recommended budgets
Get recommended bids
Ad
Create an ad
Smart Creative
(Deprecated) Automated Creative Optimization
(Deprecated) Create ACO ads
Identities
Deeplink
Custom Product Pages
AIGC self-disclosure toggle
Automatic Enhancements
FAQs
API reference
Audience Management
Overview
Guides
Audience types
About Streaming API
Guidelines for identifier normalization
Create an audience
Create a Custom Audience
Create a Customer File Audience
Create an audience by rule
Create a Lookalike Audience
Create a Saved Audience
Manage audiences
FAQs
API reference
Reporting
Overview
Guides
Synchronous and asynchronous reports
Run a synchronous report
Run an asynchronous report
Report types
Basic reports
Supported dimensions
Supported metrics for a dimension in basic reports
180-day attribution window metrics together with the dimension minis_id
Supported metrics
Supported filters
Audience reports
Supported dimensions
Supported metrics for a dimension in audience reports
Supported metrics
Supported filters
Playable ad reports
Supported dimensions
Supported metrics for a dimension in playable ad reports
Supported metrics
Supported filters
DSA reports
Supported dimensions
Supported metrics
Supported filters
(Deprecated) Reservation ad reports
(Deprecated) Supported dimensions
(Deprecated) Supported metrics for a dimension in reservation ad reports
(Deprecated) Supported metrics
(Deprecated) Supported filters
Business Center reports
Supported dimensions
Supported metrics for a dimension in Business Center reports
Supported metrics
Supported filters
(To-be-deprecated) GMV max ads reports
(To-be-deprecated) Supported dimensions
(To-be-deprecated) Supported metrics
Best practices to reduce timeouts in synchronous reports
Data latency for reports
Reporting performance improvements
FAQs
Reporting Subscription API
API reference
Ad Measurement
Overview
Guides
Events API 2.0
Events API for Web
Setup guide for Web
Send TikTok Click ID (ttclid)
Send TikTok Cookie (_ttp)
Set up External ID
Event Deduplication
Verify Events API setup
Work with Payload Helper for Web
FAQs
Events API for Offline
Setup guide for Offline
Verify Offline Events API setup
FAQs
Events API for App
Setup guide for App
Verify Events API setup
Work with Paylopad Helper for App
Events API for CRM
Setup guide for CRM
Verify Events API setup
FAQs
Authentication
Parameters
Responses and errors
Supported events
Limited data use
Payload Helper
Payload Converter
Send Custom Attribution data to TikTok via Events API 2.0
Events API 1.0
Events API : App
Events API : Web
Get started
Report web events and parameters
Set up Advanced Matching
Set up TikTok Click ID and Cookies
Set up External ID
Verify Events setup
Event deduplication
FAQs
Events API: Offline
Get Started
FAQs
Report Offline Events and Parameters
Limited Data Use
Events API Gateway
Self-Host setup guide
Tenants
User management
Settings
Pixel integration with Gateway
Uninstall the Events API Gateway
Changelog
TikTok App Events SDK
Release history
Getting started
Android installation
iOS installation
Unity installation
React Native installation
Upgrading the SDK
Combined TikTok App Events and Pangle SDK
Configuring app event reporting in existing Pangle SDK integrations
Additional features
Advanced Predictive Measurement
Deeplinks and deferred deeplinks
Enhance data postback
In-app ad revenue reporting
SKAdNetwork reporting and schema mapping
Compliance best practices
Limited Data Use
Age Gating
Resources for data sharing after user consent
Reference
Standard event constants and classes
Mobile apps
Supported app events
Pixel
Supported Pixel events
Advanced Matching
Install Pixel using code
Pixel Cookie consent mode
Work with Single Page Applications
Work with CSP
Debug mode
Limited Data Use
Google Tag Manager (GTM) Integration
TikTok Pixel only setup
Events API and Pixel setup
GTM container changes
Set up events with data layer
Set up events manually
Verify GTM setup
API reference
Organic API
Overview
Accounts API
Overview
Guides
Get started
Authorization
FAQs
Authentication
Rate limits
Manage URL properties
Manage comments on owned TikTok videos
Manage TikTok post ad authorization
Accounts Insights data latency
Webhooks
Webhook event types
Post publishing events
Comment update event
Webhook verification
FAQs
API reference
Mentions API
Overview
Guides
Get started
Authorization
Authentication
Rate limits for Mentions API
FAQs
Appendix
API reference
TikTok One API
Overview
Guides
Get started for TTO API
Obtain authorization and authentication from a TTO Creator Marketplace account
Get authorization from Creators
Get Creator insights
TTO Creator Marketplace Content Linking
Create and manage a TTO Creator Marketplace campaign
Get Sparks Ads authorization
Rate limits for TTO API
API reference
Discovery API
Overview
Rate limits for Discovery API
API Reference
Spark Ads Recommendation API
Overview
Rate limits for Spark Ads Recommendation API
API reference
Business Messaging API
Overview
Guides
Get started
Access to Business Messaging API
Data security and privacy review
US data security review
Authorization
Authentication
Manage direct messages for a TikTok account
Messaging limits for Business Messaging API
Manage automatic messages for a TikTok account
Manage the welcome message for a TikTok account
Manage the suggested questions for a TikTok account
Manage the chat prompts for a TikTok account
Manage the new follower message for a TikTok account
Unlock conversations
Return codes
API Reference
API Reference
Accounts
Access token inspector
Get the authorized TikTok account permission scopes via access token
Insights
Get profile data of a TikTok account
Get post data of a TikTok account
Get benchmarks for a business category
Get the post privacy settings of a TikTok account
Comments
Get comments on an owned video
Get all replies to a comment
Create a new comment on an owned video
Upload a comment image
Reply to an existing comment on an owned video
Like/unlike an existing comment on an owned video
Hide/unhide an existing comment on an owned video
Delete an existing comment on an owned video
Posts
Publish a public video post to an owned account
Publish a photo post to an owned account
Get the publishing status of a TikTok post
Get recommended hashtags for TikTok accounts
Get the location tags for a TikTok account
Ad authorization
Enable or disable the ad authorization setting for a TikTok post
Extend the authorization validity period of a TikTok post
Get the authorization status of a TikTok post
Delete the authorization code of a TikTok post
URL properties
Add a URL property to an ad account
Check the URL property verification result
Delete the verified ownership of a URL property
Get the list of added URL properties under an ad account
Webhooks
Create or update a TikTok account Webhook configuration
Get TikTok account Webhook configurations
Delete a TikTok account Webhook configuration
Ads
Get ads
Create Manual Ads
Update ads
Update the statuses of ads
Ad Accounts
Get authorized ad accounts
Get ad account details
Ad Comments
Get comments
Get related comments
Update the statuses of comments
Reply to a comment
Delete a comment
Create a comment export task
Get the status of a comment export task
Download exported comments
Ad Comments - Blocked Words
Create blocked words
Update a blocked word
Check the statuses of words
Get blocked words
Delete blocked words
Create an export task (blocked words)
Check the status of an export task (blocked words)
Download exported data
Ad Diagnosis
Get diagnoses for ad groups
Ad Groups
Get ad groups
Get the dynamic quota on active ad groups
Estimate audience size
Create a Manual Ad Group
Update an ad group
Update the statuses of ad groups
Update the budgets of ad groups
Ad Review
Get review info of ad groups
Get review info of ads
Appeal a rejection
Audience
Customer File
Upload an audience file
Create an audience by file
Audience segment
Create/Delete an audience segment
Add/Delete audience segment mappings
Update an audience
Get all audiences
Get audience details
Create an audience by rule
Create a lookalike audience
Refresh a lookalike audience
Delete audiences
Share audiences
Cancel the sharing of an audience
Get the sharing log of an audience
Apply audiences to ad groups
Get the application log of audiences
Saved Audience
Create a Saved Audience
Get details of Saved Audiences
Delete Saved Audiences
Audience Insights
Get details of potential audiences
Get details of audience overlap
Authentication
Obtain a long-term access token
Revoke a long-term access token
Obtain a short-term access token
Renew a short-term access token
Revoke a short-term access token
Automated Rules
Create rules
Get rules by ID
Get rules by filters
Get rule results
Get result details
Update rules
Update the statuses of rules
Bind/Unbind rules
BC Management
Get Business Centers
Get the activity log of a Business Center
BC Payments
Process a payment
Get the balance and budget of ad accounts
Get the balance of a BC
Get the transaction records of a BC or ad accounts
Get the transaction records of ad accounts
Get the transaction records of a BC
Get the budget change history of an ad account
Get the cost records of a BC and ad accounts
BC Payment Portfolios
Get Payment Portfolios
Create a Payment Portfolio
Link ad accounts to a Payment Portfolio
Allocate the credit line to Payment Portfolios
Get ad accounts linked to a Payment Portfolio
Get authorized users for a Payment Portfolio
BC Assets
Get industries for ad account creation
Create an ad account
Update an ad account
Disable an ad account
Upload a business certificate
Get qualifications within a Business Center
Check the UnionPay verification requirement for a business license
Submit UnionPay verification for a business license
Request access to an ad account from a Business Center
Create an Organization Account in a Business Center
Get assets
Get assets as admin
Assign an asset
Unassign an asset
Request to link a TikTok account to a Business Center
Unlink a TikTok account from a Business Center
Obtain a TikTok account ad delivery authorization URL
Link a TikTok account to an ad account in Business Center
Unlink a TikTok account from an ad account in Business Center
Get ad accounts linked to a TikTok account in Business Center
Manage a pixel
Transfer a pixel from advertiser to BC
Link a pixel to ad accounts / Unlink
Get ad accounts linked to a pixel
Get partners by an asset
Get members by an asset
Delete assets from a BC
Get binding info of an asset
BC Asset Groups
Create an Asset Group
Update an Asset Group
Get all Asset Groups
Get the details of an Asset Group
Delete Asset Groups
BC Billing Groups
Create a Billing Group
Update a Billing Group
Get Billing Groups
Get the advertiser list of a Billing Group
BC Partners
Get the partners of a BC
Add a partner to a BC
Delete a partner from a BC
Cancel the sharing of assets
Get the assets of a partner
BC Members
Get the members of a BC
Invite members to a BC
Update info of a BC member
Delete a member from a BC or revoke a member invitation
BC Invoices
Get the invoices of a BC
Get the unpaid amount of a BC
Download the invoices of a BC
Download synchronously
Download asynchronously
Create an asynchronous download task
Get asynchronous download tasks
Get asynchronous download task list
BC Reporting
Get currencies and registration areas for ad accounts
Brand Safety
Get the Brand Safety Hub settings of an ad account
Set or update the Brand Safety Hub settings of an ad account
Business Messaging
Direct messages
Send a message to a conversation
Get a list of conversations
Get a list of messages
Upload an image
Download an image or a video from a message
Check the capability of a TikTok account
Enable or disable Comment-to-Message for a TikTok account
Get the Comment-to-Message setting of a TikTok account
Webhooks
Create a Business Messaging Webhook configuration
Get a Business Messaging Webhook configuration
Delete a Business Messaging Webhook configuration
Automatic messages
Create an automatic message for a TikTok account
Update the automatic message for a TikTok account
Turn on or turn off an automatic message for a TikTok account
Get the automatic messages for a TikTok account
Delete the automatic message for a TikTok account
Sort the automatic message for a TikTok account
Campaign
Get campaigns
Create a Manual Campaign
Update a campaign
Update the operation statuses of campaigns
Get the quota for a SKAN Dedicated Campaign per ad network
Create an asynchronous copy task for a Manual Campaign
Get the results of an asynchronous copy task for a Manual Campaign
(Deprecated) Get the quota for an iOS 14 Dedicated Campaign
Catalog Management
Create a catalog
Update the name of a catalog
Delete a catalog
Get catalogs
Get the lexicon list for a catalog
Migrate a catalog to a BC
Get available regions
Get locations and currencies
Get the overview of a catalog
Catalog Event Sources
Bind an event source to a catalog
Unbind an event source from a catalog
Get event source binding info of a catalog
Catalog Feeds
Create a feed
Get feeds
Update a feed
Delete a feed
Get the log of a feed
Update the schedule status of a feed
Catalog Products
Upload products via a file URL
Upload products via a JSON schema
Update products
Remove products
Get products
Get the product handling log
Catalog Product Sets
Get product sets
Get products in a product set
Create a product set by conditions
Create a product set by file
Update a product set
Delete product sets
Catalog Videos
Upload catalog videos via a file URL
Get the catalog video handling log
Get the uploaded catalog videos within a catalog
Delete uploaded catalog videos
Catalog Video Templates
Get video packages
(Deprecated) Create a video package
(Deprecated) Update the name of a video package
(Deprecated) Delete a video package
(Deprecated) Upload a video template
(Deprecated) Preview video templates
Catalog Diagnostics
Get synchronous catalog product diagnostic information
Create an asynchronous download task for catalog product diagnostic information
Download asynchronous catalog product diagnostic information
Get catalog event source diagnostic information
Get catalog event trends and match rate
Catalog Insights
Get filters for catalog product insights
Get trending catalog products
Get trending catalog product categories
Change Log
Create a change log download task
Check the status of a download task
Get the downloaded file
Creative Pre-review
Create a creative pre-review task
Get the result of a creative pre-review task
Creative Portfolios and end cards
Create a portfolio or an end card
Get a portfolio or an end card by ID
Get portfolios or end cards within an ad account
Delete portfolios or end cards
Upload an HTML end card file
Get the statuses of HTML end card files
Creative Reports
Creative basic reports
Supported metrics in creative basic reports
Video Insights reports
Supported metrics in Video Insights reports
Creative Insights
Get ad benchmarks
Get in-second performance
Creative Tools
(Deprecated) Callback request details
(To-be-deprecated) Edit an image
Preview an ad or a creative
(Deprecated) Create a Smart Video Soundtrack task
(Deprecated) Create a Quick Optimization task
(Deprecated) Create a Smart Video task
Share creative assets
Delete creative assets
Get Smart Text recommendations
Get recommended CTAs
Create a Smart Fix task
Get the results of a Smart Fix task
Get Creative Fatigue Detection results
Custom Conversions
Get Custom Conversions associated with an event source
Get the details of a Custom Conversion
Create a Custom Conversion
Update a Custom Conversion
Delete a Custom Conversion
Discovery
Get popular hashtags
Get details of a popular hashtag
Get trending videos related to hashtags
Get popular tracks from the Commercial Music Library
Get trending videos related to tracks
Get trending search keywords
Get recommended search keywords
(Deprecated) Dynamic Scene
(Deprecated) Submit materials
(Deprecated) Create an async task
(Deprecated) Get the results of an async task
(Deprecated) Get all videos
(Deprecated) Run a report
Events 2.0
Report App, Web, Offline, or CRM Events
Events 1.0
App Events
Report an App Event
Report App Events in bulk
Get info of an app
Create an app
Update an app
Get the app list
Get App Conversion Events
Get App Retargeting Events
Pixel Events
Report a Web Event
Report Web Events in bulk
Get pixels
Create a pixel
Update a pixel
Create Pixel Events
Update a Pixel Event
Delete a Pixel Event
Get Instant Page events
Get Pixel Event statistics
Offline Events
Create an Offline Event set
Update an Offline Event set
Delete an Offline Event set
Get Offline Event sets
Report an Offline Event
Report Offline Events in bulk
CRM Events
Get CRM Event Sets
Create a CRM Event Set
CTM Events
Get the message event sets for ad creation
Files
Upload a file
Start a file chunk upload task
Transfer a file chunk
Finish a chunk upload task
Check the names of files
GMV Max
Get GMV Max Campaigns
Get the details of a GMV Max Campaign
Create a GMV Max Campaign
Update a GMV Max Campaign
Update the status of a GMV Max Campaign
Get the recommended GMV Max ROI target and budget
Create a max delivery or creative boost session
Update a max delivery or creative boost session
Get max delivery or creative boost sessions within a campaign
Get details of max delivery or creative boost sessions
Delete a max delivery or creative boost session
Remove or add back creatives in a GMV Max Campaign
Get TikTok Shops for GMV Max Campaigns
Check the availability of a TikTok Shop for Product GMV Max Campaigns
Get identities for GMV Max Campaigns
Check the occupancy of identities or products in Shopping Ads
Get posts for a Product GMV Max Campaign
(To be deprecated) Get details of videos in customized posts
Create shop-level customized TikTok posts
Get customized TikTok posts
Delete customized TikTok posts
Get product linkage details of videos in customized posts
Get the TikTok Shop exclusive authorization status of an ad account
Grant an ad account exclusive authorization for a TikTok Shop
Run a GMV Max Campaign report
Metrics in GMV Max Campaign reports
Identity
Create an identity
Delete an identity
Get the identity list
Get info about an identity
Get posts under an identity
Get live videos under an identity
Get music authorization info of a video
Get info about TikTok posts
Images
Upload an image
Update the name of an image
Get info about images
Search for images
Leads
Create a test lead
Get a test lead
Delete a test lead
Create a lead download task
Download leads
Get form libraries
Migrate leads to a BC
Get the fields of an Instant Form
Get fields of an Instant Form or direct message leads
Get an Instant Form lead or a direct message lead
Media Mix Modeling
Create an MMM data request
Check the status of an MMM data request
Obtain the download URL for MMM data
Get the MMM data request history
MCP Authorization
Get authorization server metadata
Discover authorization servers
Register a client application for TikTok for Business MCP server
Request user authorization for TikTok for Business MCP server
Exchange a TikTok for Business MCP authorization code for tokens
Refresh a TikTok for Business MCP access token
Revoke a TikTok for Business MCP token
Register a client application for TikTok Social MCP server
Request user authorization for TikTok Social MCP server
Exchange a TikTok Social MCP authorization code for tokens
Refresh a TikTok Social MCP access token
Revoke a TikTok Social MCP token
Use MCP tools
HTTP Status Codes for MCP Authorization API
Mentions
Get top 1000 mentioned posts
Get the details of a mentioned post from mentions webhook
Get frequent keywords used in top 1000 mentioned posts
Get frequent hashtags used in top 1000 mentioned posts
Get mention content for top 1000 brand hashtag posts
Get valid brand mention hashtags for a TikTok account
Enable brand hashtags for a TikTok account
Get enabled hashtags for a TikTok account
Delete an enabled brand hashtag for a TikTok account
Get top 1000 comment mentions on posts
Get the details of a comment mention from webhooks
Reply to a mention in comments
Create a Mentions Webhook configuration
Get a Mentions Webhook configuration
Delete a Mentions Webhook configuration
Music
Upload a piece of music
Get the music list
Negative Keywords
Get negative keywords
Create negative keywords
Update a negative keyword
Delete negative keywords
Download negative keywords
Page
Get the Page ID
Create a TIP Editor SDK access token
Validate a TIP Editor SDK access token
Renew a TIP Editor SDK access token
Playable Ads
Upload a playable asset
Check the status of a playable asset
Save a playable asset
Get playable assets
Delete a playable asset
Reach & Frequency
Get inventory estimates
Create an R&F ad group
Update an R&F ad group
Cancel the R&F ad order
Get estimated info of R&F ad groups
Query contracts
Get R&F time zones
Reporting
Run a synchronous report
Create an asynchronous report task
Get the status of an async report task
Download the output of an async report task
Cancel an asynchronous report task
Showcase
Get identities with Showcase permission under an ad account
Get the available regions for a Showcase via identity
Get the available products in a Showcase
Smart Creative
Get Smart Creative materials
Create Smart Creative ads
Update Smart Creative materials
Update the statuses of Smart Creative materials
(To be deprecated) Legacy Smart+
(To be deprecated) Get the dynamic quota on Legacy Smart+ Campaigns
(To be deprecated) Create a Legacy Smart+ Campaign
(To be deprecated) Update a Legacy Smart+ Campaign
(To be deprecated) Get Legacy Smart+ Campaigns
(To be deprecated) Disable or enable creatives in a Legacy Smart+ Campaign
(To be deprecated) Run a Legacy Smart+ Campaign report
(To be deprecated) Metrics in Legacy Smart+ Campaign reports
Upgraded Smart+
Campaigns
Get Upgraded Smart+ Campaigns
Create an Upgraded Smart+ Campaign
Update an Upgraded Smart+ Campaign
Update the operation statuses of Upgraded Smart+ Campaigns
Create an asynchronous copy task for an Upgraded Smart+ Campaign
Get the results of an asynchronous copy task for an Upgraded Smart+ Campaign
Get the dynamic quota on Upgraded Smart+ Campaigns
Ad groups
Get Upgraded Smart+ Ad Groups
Create an Upgraded Smart+ Ad Group
Update an Upgraded Smart+ Ad Group
Update the operation statuses of Upgraded Smart+ Ad Groups
Update the budgets of Upgraded Smart+ Ad Groups
Ads
Get Upgraded Smart+ Ads
Create an Upgraded Smart+ Ad
Update an Upgraded Smart+ Ad
Update the operation statuses of Upgraded Smart+ Ads
Disable or enable creatives in an Upgraded Smart+ Ad
Get recommended creatives for an Upgraded Smart+ Ad Group
Get creatives in an Upgraded Smart+ Ad
Preview Upgraded Smart+ Ads
Ad Review
Get the review info of Upgraded Smart+ Ads
Get the review info of Upgraded Smart+ Ad creatives
Appeal rejection of an Upgraded Smart+ Ad
Reporting
Run an Upgraded Smart+ Creative Overview Report
Supported dimensions for Upgraded Smart+ Creative Overview Reports
Supported ad-level metrics for Upgraded Smart+ Creative Reports
Run an Upgraded Smart+ Creative Breakdown Report
Supported dimensions for Upgraded Smart+ Creative Breakdown Reports
Spark Ads Recommendation
Get Spark Ads video recommendations for a TikTok account
Get Spark Ads video recommendations for a TTO account
Create a campaign, an ad group, and a Spark Ad in one step
Default settings for All-in-One Spark Ads
Spark Ads Using Authorized Posts
Get info about a Spark Ad post
Apply an authorization code
Get Spark Ad posts
Unbind a Spark Ad post
Super Split Test
Create a split test
Update the time of a split test
End a split test
Get the results of a split test
Run the winning ad group
Subscription
Create a subscription
Get subscription details of a developer app
Cancel a subscription
Terms
Get Terms
Sign Terms
Check the status of Terms
TikTok Ad Network
Get the TikTok Ad Network block list
Update the TikTok Ad Network block list
Get the TikTok Ad Network audience packages
TikTok One
Get, renew or revoke a Creator access token
Obtain the authorized Creator permissions
Get authorized TTO Creator Marketplace accounts
Check TTO Creator Status
Get the details of a TTO Creator Marketplace account
Get TTO Public Account Insights
Get TTO Public Media Insights
Get Authorized TTO Creator Insights
Get Authorized TTO Media Insights
Get TTO creator ranking or search labels
Get top TTO creator rankings
Discover TTO creators
Create a Brand Profile for your TTO account
Get the Brand Profiles for your TTO account
Create or update a TTO Creator Marketplace campaign
Update a TTO Creator Marketplace campaign
Get TTO Creator Marketplace campaigns
Send or revoke a TTO video linking request
Get TTO video linking requests as a brand
Report on TTO Creator Marketplace videos
Apply for Spark Ads authorization
Get the authorization status
Create a webpage anchor
Get webpage anchors
Delete a draft anchor
Join a TTO Creator Marketplace campaign as a creator
Link a video to a TTO Creator Marketplace campaign as a creator
Get TTO video linking requests as a creator
Approve or reject a TTO video linking request as a creator
TikTok Store
Get available stores under an ad account
Get products within a TikTok Shop
Tools
Search for location targeting tags
Obtain details about location targeting tags by ID
Get available locations by different settings
Get available locations by advertiser ID
Get languages
Search for or list targeting categories and hashtags for interests and behaviors
Get general interest categories
Get additional interest categories
Search for additional interest categories
Get additional interest categories by ID
Get action categories
Search for targeting hashtags
Get targeting hashtags by ID
Get recommended interest and action categories
Get recommended search keywords
Get Search Ads Campaign Health diagnoses
Discover new keywords
Get OS versions
Get device models
Get carriers
Get internet service providers
Get available contextual tags
Get details of contextual tags
Get available content exclusion categories
Get details of content exclusion categories
(To-be-deprecated) Get recommended budgets
(To-be-deprecated) Get recommended bids
Get a suggested bid
Check Value-Based Optimization eligibility
Get the authorization status of a Brand Safety partner
(Deprecated) Get available post-bid third-party measurement partners
Get the verification results of a URL
Get region calling codes and region codes for phone numbers
Get time zones
Get a TikTok in-app link
Get the campaign labels of an ad account
Get the TikTok Minis within an ad account
Get the available TikTok Series within an ad account
Get available attribution sources and data sources for an app
Get bid protection statuses
Get bid protection history
Get rule sets within an ad account
Create, update, or delete a rule set within an ad account
Get available attribution windows and event count by different settings
Get new advertiser incentive coupons for an ad account
Get performance protection offers for an account
User
Video
Upload a video
Update the name of a video
Get info about videos
Search for videos
Get suggested thumbnails for a video
Verification
Get available verification document types for a region
Upload verification documents
Submit a verification request for your account
Check the verification status of your account
Welcome Messages
Create a welcome message within an ad account
Get welcome messages within an ad account
API Playground
Available endpoints in API Playground
API Service Status Page
Appendix
Return codes
HTTP Status Codes
Enumerations
Permission scope
Location IDs
Location code
Time zone
Interest category
Industries
Brand Profile industry IDs
Currency-specific precision
Mapping between different promotion types
Filterable destination page type for an advertising objective
Advertising Policies
TikTok’s Politics, Governments, and Elections Advertising Policy
TikTok’s Anti-Discrimination Ad Policy
New age restrictions for ads on TikTok
Object ID uniqueness
Upgraded Smart+ ad creative combinations by identity and ad type
Available targeting settings for different targeting optimization modes in Upgraded Smart+ Ad Groups
Available product information settings in Upgraded Smart+ Campaigns
SDK
/oauth2/access_token/
Comparing v1.2 and v1.3
Request
Example
Response
Example
/oauth/token/
Request
Example
Content-Type as application/x-www-form-urlencoded
Content-Type as application/json
Response
Example
Obtain a long-term access token

Use one of the two endpoints to generate a long-term access token: /oauth2/access_token/ and /oauth/token/.

A long-term access token is a type of token that you can obtain after receiving authorization from an ad account, a Business Center account, or a TikTok One Creator Marketplace account. The token does not expire. If you want to revoke a long-term access token, use /oauth2/revoke_token/.

Note
/oauth2/access_token/ only supports Content-Type as application/json, while /oauth/token/ supports Content-Type as application/json or application/x-www-form-urlencoded.

/oauth2/access_token/

Use this endpoint to get a long-term access token that does not expire.

The only supported Content-Type value is application/json. To generate an access token via Content-Type as application/x-www-form-urlencoded, see the /oauth/token/ section below.

Comparing v1.2 and v1.3

The following table outlines the differences between v1.2 and v1.3 endpoints.

Changes	v1.2	v1.3

Endpoint path
	
/v1.2/oauth2/access_token/
	
/v1.3/oauth2/access_token/

Request parameter data type
	
app_id : number
	
app_id: string

New request parameters
	
/
	
return_advertiser_ids

Response parameter date type
	
advertiser_ids: number[]
	
advertiser_ids: string[]
Request

Endpoint https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token/

Method POST

Header

Field	Data Type	Description

Content-Type Required
	
string
	
Request message type
Accepted format: "application/json"

Parameters

Field	Data Type	Description

app_idRequired
	
string
	
ID of your developer app.

To find the App ID, navigate to My Apps > App Detail > Basic Information.

secretRequired
	
string
	
Secret of your developer app.

To find the Secret, navigate to My Apps > App Detail > Basic Information.

auth_code Required
	
string
	
The authorization code (auth_code) generated by your Advertiser authorization URL.

The code is valid for one hour and can only be used once.

To find out how to get the authorization code based on the type of API you use, see the "Authorization URL" row in Comparing authorization for different APIs.

return_advertiser_ids
	
boolean
	
Whether to return the full list of ad accounts that the generated token can access through advertiser_ids in the response.

Supported values: true, false.

Default value: true.

Note: If you have access to thousands of ad accounts or more, setting this field to false can prevent timeouts when retrieving the full list of all advertiser IDs in the response.

Example
curl --location -request POST 'https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token/' \ --header 'Content-Type: application/json' \ --data '{ "app_id": "{{app_id}}", "secret": "{{secret}}", "auth_code": "{{auth_code}}" }'
Response
Field	Type	Description

code
	
number
	
Return code. For the complete list of response codes and descriptions, see Return codes.

message
	
string
	
Response message. For details, see Return codes.

request_id
	
string
	
The unique ID of the request.

data
	
object
	
Return data.

access_token
	
string
	
The long-term access token for permission verification

advertiser_ids
	
string[]
	
The list of ad accounts that the token can access.

When return_advertiser_ids is set to false in the request, this field will be an empty string array ([]).

scope
	
number[]
	
The scope of permissions granted to the access token.
See Permission scope to learn about the permission that a scope ID (value of scope) corresponds to.
Example
HTTPS/1.1 200 OK { "message": "OK", "code": 0, "data": { "access_token": "xxxxxxxxxxxxx", "scope": [ 4 ], "advertiser_ids": [ "123456789", "123456781" ] }, "request_id": "2020042715295501023125104093250" }
/oauth/token/

Use this endpoint to get an access token. The supported Content-Type values are application/x-www-form-urlencoded and application/json. This is a new endpoint in TikTok API for Business v1.3.

Request

Endpoint https://business-api.tiktok.com/open_api/v1.3/oauth/token/

Method POST

Header

Field	Data Type	Description

Content-Type Required
	
string
	
Request message type
Accepted format: [application/x-www-form-urlencoded, application/json]

Parameters

Field	Data Type	Description

client_id Required
	
string
	
ID of your developer app.

To find the App ID, navigate to My Apps > App Detail > Basic Information.

client_secret Required
	
string
	
Secret of your developer app.

To find the Secret, navigate to My Apps > App Detail > Basic Information.

code Required
	
string
	
The authorization code (auth_code) generated by your Advertiser authorization URL.

The code is valid for one hour and can only be used once.

To find out how to get the authorization code based on the type of API you use, see the "Authorization URL" row in Comparing authorization for different APIs.

grant_type Required
	
string
	
The way of generating the access token.

The allowed enum value: authorization_code (To generate the access token by authorization code).
Example
Content-Type as application/x-www-form-urlencoded
curl --location --request POST 'https://business-api.tiktok.com/open_api/v1.3/oauth/token/' \ --header 'Content-Type: application/x-www-form-urlencoded' \ --data-urlencode 'grant_type=authorization_code' \ --data-urlencode 'client_id={{client_id}}' \ --data-urlencode 'client_secret={{client_secret}}' \ --data-urlencode 'code={{code}}'
Content-Type as application/json
curl --location --request POST 'https://business-api.tiktok.com/open_api/v1.3/oauth/token/' \ --header 'Content-Type: application/json' \ --data-raw '{ "grant_type": "authorization_code", "client_id": "{{client_id}}", "client_secret": "{{client_secret}}", "code": "{{code}}" }'
Response
Field	Type	Description

code
	
number
	
Response code. For the complete list of response codes and descriptions, see Return codes.

message
	
string
	
Response message. For details, see Return codes.

request_id
	
string
	
The log ID of a request, which uniquely identifies the request.

access_token
	
string
	
The long-term access token for permission verification.

token_type
	
string
	
Token type. Enum values: Bearer (Bearer token. Anyone in possession of the token can use it to access the associated resources).

advertiser_ids
	
string[]
	
The list of ad accounts that the token can access.

scope
	
number[]
	
The endpoints that the token can access.
See Permission scope to learn about the permission that a scope ID (value of scope) corresponds to.
Example
HTTPS/1.1 200 OK { "scope": [ 16000000, 1, 2, 3, 4, 5, 6, 7, 8, 9, 7043626160646946818, 7050363942434013185, 7134840184444616705, 11000000, 18000000, 15000000, 10000, 19000000, 12000000, 20000000, 13000000, 17000000, 14000000 ], "access_token": "xxx", "token_type": "Bearer", "advertiser_ids": [ xxxxxxxxxxxxxxxxxxx ], "code": 0, "message": "OK", "request_id": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" }
Was the information helpful?
Yes
No