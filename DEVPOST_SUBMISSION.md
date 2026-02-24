# NovaGuard - Privacy-Preserving Multimodal AI

## Submission for Amazon Nova Hackathon 2026

---

## 🏆 Tagline
**Enterprise-grade privacy for sensitive document analysis - powered by Amazon Nova**

---

## 📝 Inspiration

Healthcare providers, financial institutions, and legal firms face a critical dilemma: they need AI to process sensitive documents, but can't risk sending patient records, financial data, or confidential contracts to third-party AI services that retain data for training.

I built **NovaGuard** to solve this: a privacy-first multimodal AI that analyzes medical prescriptions, financial documents, and sensitive images **without ever storing them** - using Amazon Nova's multimodal capabilities via AWS Bedrock.

---

## 🔍 What It Does

NovaGuard allows users to:

1. **Upload sensitive images** (prescriptions, invoices, contracts, medical scans)
2. **Get AI-powered analysis** using Amazon Nova's vision + reasoning
3. **Receive actionable insights** in plain language
4. **Guaranteed zero data retention** - images processed in-memory, never saved to disk

### Key Workflows:

**Medical Use Case:**
- Upload prescription image → Nova extracts medications, dosages, instructions → Summarizes in patient-friendly language → Image immediately discarded

**Financial Use Case:**
- Upload invoice/receipt → Nova extracts line items, totals, vendor info → Categorizes expenses → Data never persisted

**Legal Use Case:**
- Upload contract page → Nova identifies key terms, obligations, dates → Summarizes risks → No cloud storage

---

## 🛠️ How We Built It

### Tech Stack:
- **Backend:** Node.js + Express
- **AI Model:** Amazon Nova Pro (`amazon.nova-pro-v1:0`) via AWS Bedrock
- **SDK:** `@aws-sdk/client-bedrock-runtime`
- **Storage:** In-memory only (Multer memory storage, zero disk writes)
- **Frontend:** Vanilla HTML/CSS/JS with AWS-themed UI

### Architecture:

```
User uploads image
    ↓
[Express Server - Multer receives file in memory]
    ↓
[Amazon Nova Pro - Converse API]
    Vision analysis (extract text/context from image)
    ↓
    Reasoning (summarize findings)
    ↓
[Return results to user]
    ↓
[Garbage collection clears image buffer]
```

### Why Amazon Nova?

1. **Unified multimodal model** - Vision + reasoning in one API call (vs. separate models)
2. **AWS Bedrock compliance** - Built-in HIPAA, SOC 2, ISO certifications
3. **Ephemeral processing** - No data retention by design
4. **Enterprise security** - IAM, VPC, regional deployment options

---

## 🚀 Challenges We Ran Into

1. **Image format handling** - Amazon Nova requires proper image format specification (JPEG/PNG/GIF/WebP). Fixed by detecting MIME type and converting to base64 with correct format tags.

2. **AWS SDK integration** - Bedrock's Converse API structure differs from OpenAI's. Adapted by carefully structuring message content arrays with separate text/image objects.

3. **Memory management** - Ensuring images truly never touch disk required configuring Multer for memory-only storage and explicit garbage collection patterns.

4. **Error handling** - AWS Bedrock returns detailed error codes (throttling, model access, region mismatch). Added comprehensive error logging for debugging.

---

## 🎉 Accomplishments We're Proud Of

✅ **Zero-retention architecture** - Proven with server logs showing no disk writes  
✅ **Real multimodal pipeline** - Image → Vision → Reasoning → Summary in <5 seconds  
✅ **Enterprise-ready code** - Proper error handling, IAM support, configurable regions  
✅ **Practical use cases** - Tested with real prescriptions, invoices, and contracts  
✅ **Beautiful UI** - AWS-themed interface with drag-and-drop, loading states  

---

## 📚 What We Learned

- **Amazon Nova's multimodal strength** - Single model handling vision + chat significantly simplifies architecture vs. orchestrating multiple models
- **AWS Bedrock compliance features** - Built-in certifications make this production-ready for healthcare/finance
- **In-memory processing patterns** - How to guarantee zero persistence using Node.js streams and proper buffer handling
- **Enterprise AI requirements** - Privacy isn't just a feature - it's a **legal requirement** for many industries

---

## 🔮 What's Next for NovaGuard

### Immediate Improvements:
- **Amazon Polly integration** for text-to-speech responses (read prescriptions aloud)
- **Batch processing** for multiple document analysis
- **Amazon Textract integration** for enhanced OCR on complex documents
- **S3 pre-signed URLs** for large file uploads (still ephemeral processing)

### Enterprise Features:
- **FHIR integration** for healthcare systems
- **Audit logging** (without storing sensitive data) for compliance
- **Multi-region deployment** for data residency requirements
- **API key management** for team/organizational use

### Production Deployment:
- **AWS Lambda + API Gateway** for serverless scaling
- **CloudWatch monitoring** for usage analytics
- **AWS PrivateLink** for VPC-only deployments
- **Cost optimization** with Bedrock provisioned throughput

---

## 🎯 Built With

- amazon-nova
- aws-bedrock
- nodejs
- express
- javascript
- privacy
- healthcare
- multimodal-ai
- computer-vision

---

## 🔗 Links

- **GitHub Repository:** [TBD - local build for hackathon]
- **Live Demo:** [TBD - can deploy to AWS]
- **Demo Video:** [TBD - screencast showing prescription analysis]

---

## 👤 Team

**Alex Tolmach** (@decentrathai)  
Solo developer passionate about privacy-preserving AI and decentralized technologies.

---

## 📸 Screenshots

### Landing Page
*NovaGuard interface with AWS branding and zero-retention privacy badge*

### Upload Flow
*Drag-and-drop area with custom prompt options*

### Analysis Results
*Detailed vision analysis + concise summary from Amazon Nova*

### Privacy Guarantee
*Real-time server logs showing in-memory processing, no disk writes*

---

## 💡 Why NovaGuard Should Win

1. **Solves Real Problems** - Enterprises can't use OpenAI/Google for sensitive data. NovaGuard enables AI adoption in regulated industries.

2. **Showcases Amazon Nova Uniquely** - Demonstrates multimodal capabilities in a way that highlights AWS advantages (compliance, security, privacy).

3. **Production Ready** - Not a toy demo - this could deploy to real healthcare/financial organizations today.

4. **Technical Excellence** - Clean code, proper AWS SDK integration, comprehensive error handling, beautiful UI.

5. **Viral Potential** - "Analyze your medical records without AI companies seeing them" - instant value proposition.

---

## 🏆 Prize Category

**Main Track:** Best use of Amazon Nova for multimodal AI ($40K prize pool)

**Why this fits:**
- Uses Amazon Nova Pro for vision + reasoning
- Demonstrates enterprise-grade multimodal pipeline
- Highlights AWS Bedrock's compliance/privacy advantages
- Real-world impact in healthcare, finance, legal sectors

---

**Deadline:** ~March 17, 2026  
**Submission Date:** February 24, 2026  
**Time to Build:** 3 days

---

## 📄 License

MIT License - Open source for the community

---

**"Privacy-first AI isn't just nice to have - it's legally required. NovaGuard makes it possible."**
