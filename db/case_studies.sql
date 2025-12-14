-- SQL schema for CaseStudies table
CREATE TABLE CaseStudies (
    CaseStudyID INT PRIMARY KEY IDENTITY(1,1),
    Title NVARCHAR(256) NOT NULL,
    Client NVARCHAR(256) NOT NULL,
    ServiceArea NVARCHAR(64) NOT NULL, -- e.g., 'AI', 'WebDev', 'M365'
    Summary NVARCHAR(MAX),
    CreatedAt DATETIME2 DEFAULT SYSUTCDATETIME()
);
