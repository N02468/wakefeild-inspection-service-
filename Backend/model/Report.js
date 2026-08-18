import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({
  vehicleNo: {
    type: String,
    required: true
  },

  containerNo: {
    type: String
  },

  balesAsPerInvoice: {
    type: Number,
    default: 0
  },

  balesFound: {
    type: Number,
    default: 0
  },

  marksLotNo: {
    type: String
  },

  sealNo: {
    type: String
  },

  netWeight: {
    type: Number,
    default: 0
  },

  driverContact: {
    type: String
  }
});

const reportSchema = new mongoose.Schema(
  {
    ciNo: {
      type: String,
      required: true
    },

    invoiceNo: {
      type: String
    },

    seller: {
      type: String
    },

    buyer: {
      type: String
    },

    consignment: {
      type: String
    },

    dateOfAttendance: {
      type: String
    },

    placeOfSdt: {
      type: String
    },

    weighbridgeName: {
      type: String
    },

    vehicles: [vehicleSchema],

    totalNetWeight: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const Report = mongoose.model("Report", reportSchema);

export default Report;