-- CreateTable
CREATE TABLE "Prediction" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "numberPhone" TEXT NOT NULL,
    "prediction" TEXT NOT NULL,
    "predictionValue" DOUBLE PRECISION NOT NULL,
    "paymentStatus" TEXT NOT NULL DEFAULT 'pending',
    "paymentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Prediction_pkey" PRIMARY KEY ("id")
);
