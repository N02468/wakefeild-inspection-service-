import React, { useState } from 'react'
import * as XLSX from 'xlsx'
import './form.css'

const Form = () => {
  const [report, setReport] = useState({
    ciNo: '',
    invoiceNo: '',
    seller: '',
    buyer: '',
    consignment: '',
    dateOfAttendance: '',
    placeOfSdt: '',
    weighbridgeName: '',
  })

  const [vehicles, setVehicles] = useState([
    {
      vehicleNo: '',
      containerNo: '',
      balesAsPerInvoice: '',
      balesFound: '',
      marksLotNo: '',
      sealNo: '',
      netWeight: '',
      driverContact: '',
    },
  ])
  const [vehicleSearch, setVehicleSearch] = useState('')
  const handleReportChange = (e) => {
    const { name, value } = e.target

    setReport((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleVehicleChange = (index, e) => {
    const { name, value } = e.target

    setVehicles((prev) =>
      prev.map((vehicle, i) =>
        i === index
          ? {
            ...vehicle,
            [name]: value,
          }
          : vehicle,
      ),
    )
  }

  const addVehicle = () => {
    setVehicles((prev) => [
      ...prev,
      {
        vehicleNo: '',
        containerNo: '',
        balesAsPerInvoice: '',
        balesFound: '',
        marksLotNo: '',
        sealNo: '',
        netWeight: '',
        driverContact: '',
      },
    ])
  }

  const removeVehicle = (index) => {
    if (vehicles.length === 1) return

    setVehicles((prev) => prev.filter((_, i) => i !== index))
  }

  const calculateShortExcess = (invoice, found) => {
    const invoiceBales = Number(invoice) || 0
    const foundBales = Number(found) || 0

    const difference = foundBales - invoiceBales

    if (difference > 0) {
      return `Excess ${difference}`
    }

    if (difference < 0) {
      return `Short ${Math.abs(difference)}`
    }

    return 'Nil'
  }
  const filteredVehicles = vehicles.filter((vehicle) => {
    const search = vehicleSearch.toLowerCase().trim()

    if (!search) return true

    return (
      vehicle.vehicleNo.toLowerCase().includes(search) ||
      vehicle.containerNo.toLowerCase().includes(search) ||
      vehicle.marksLotNo.toLowerCase().includes(search) ||
      vehicle.sealNo.toLowerCase().includes(search) ||
      vehicle.driverContact.toLowerCase().includes(search)
    )
  })
  const exportReport = () => {
    const workbook = XLSX.utils.book_new()

    const rows = []

    // Company heading
    rows.push([
      'WAKEFEILD INSPECTION SERVICES PAKISTAN (PRIVATE) LIMITED',
    ])

    rows.push(['S D T / WEIGHBRIDGE (TRAILER-WISE) REPORT'])

    rows.push([])

    // Basic information
    rows.push([
      'CI No:',
      report.ciNo,
      '',
      'Invoice No:',
      report.invoiceNo,
    ])

    rows.push([
      'Seller:',
      report.seller,
      '',
      'Buyer:',
      report.buyer,
    ])

    rows.push([
      'Consignment:',
      report.consignment,
      '',
      'Date of Attendance:',
      report.dateOfAttendance,
    ])

    rows.push([
      'Place of SDT:',
      report.placeOfSdt,
      '',
      'Weighbridge Name:',
      report.weighbridgeName,
    ])

    rows.push([])

    // Table heading
    rows.push([
      'S.No.',
      'Vehicle No.',
      'Container No.',
      'Bales as per Inv.',
      'Bales Found',
      'Short / Excess',
      'Marks / Lot No.',
      'Seal No.',
      'Net Weight (Kgs)',
      'Driver Contact #',
    ])

    // Vehicle rows
    vehicles.forEach((vehicle, index) => {
      rows.push([
        index + 1,
        vehicle.vehicleNo,
        vehicle.containerNo,
        vehicle.balesAsPerInvoice,
        vehicle.balesFound,
        calculateShortExcess(
          vehicle.balesAsPerInvoice,
          vehicle.balesFound,
        ),
        vehicle.marksLotNo,
        vehicle.sealNo,
        vehicle.netWeight,
        vehicle.driverContact,
      ])
    })

    // Total
    const totalWeight = vehicles.reduce(
      (total, vehicle) => total + (Number(vehicle.netWeight) || 0),
      0,
    )

    rows.push([])

    rows.push([
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      'TOTAL NET WEIGHT:',
      totalWeight,
      '',
    ])

    const worksheet = XLSX.utils.aoa_to_sheet(rows)

    // Column widths
    worksheet['!cols'] = [
      { wch: 8 },
      { wch: 18 },
      { wch: 18 },
      { wch: 18 },
      { wch: 15 },
      { wch: 18 },
      { wch: 20 },
      { wch: 15 },
      { wch: 20 },
      { wch: 20 },
    ]

    // Merge company heading
    worksheet['!merges'] = [
      {
        s: { r: 0, c: 0 },
        e: { r: 0, c: 9 },
      },
      {
        s: { r: 1, c: 0 },
        e: { r: 1, c: 9 },
      },
    ]

    // Borders + alignment
    const range = XLSX.utils.decode_range(worksheet['!ref'])

    for (let row = range.s.r; row <= range.e.r; row++) {
      for (let col = range.s.c; col <= range.e.c; col++) {
        const cellAddress = XLSX.utils.encode_cell({
          r: row,
          c: col,
        })

        if (!worksheet[cellAddress]) {
          worksheet[cellAddress] = {
            v: '',
            t: 's',
          }
        }

        worksheet[cellAddress].s = {
          alignment: {
            horizontal: 'center',
            vertical: 'center',
            wrapText: true,
          },
          border: {
            top: {
              style: 'thin',
              color: { rgb: '000000' },
            },
            bottom: {
              style: 'thin',
              color: { rgb: '000000' },
            },
            left: {
              style: 'thin',
              color: { rgb: '000000' },
            },
            right: {
              style: 'thin',
              color: { rgb: '000000' },
            },
          },
        }
      }
    }

    // Heading formatting
    worksheet['A1'].s = {
      font: {
        bold: true,
        sz: 16,
      },
      alignment: {
        horizontal: 'center',
        vertical: 'center',
      },
    }

    worksheet['A2'].s = {
      font: {
        bold: true,
        sz: 14,
      },
      alignment: {
        horizontal: 'center',
        vertical: 'center',
      },
    }

    // Table header row = row 9 (Excel row numbering)
    for (let col = 0; col < 10; col++) {
      const address = XLSX.utils.encode_cell({
        r: 8,
        c: col,
      })

      worksheet[address].s = {
        font: {
          bold: true,
        },
        alignment: {
          horizontal: 'center',
          vertical: 'center',
          wrapText: true,
        },
        border: {
          top: {
            style: 'thin',
          },
          bottom: {
            style: 'thin',
          },
          left: {
            style: 'thin',
          },
          right: {
            style: 'thin',
          },
        },
      }
    }

    // Row heights
    worksheet['!rows'] = [
      { hpt: 28 },
      { hpt: 25 },
      { hpt: 10 },
      { hpt: 22 },
      { hpt: 22 },
      { hpt: 22 },
      { hpt: 22 },
      { hpt: 10 },
      { hpt: 40 },
    ]

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Weighbridge Report',
    )

    const fileName = report.ciNo
      ? `SDT-Weighbridge-Report-${report.ciNo}.xlsx`
      : 'SDT-Weighbridge-Report.xlsx'

    XLSX.writeFile(workbook, fileName)
  }
  const saveReport = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reports",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...report,
            vehicles
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save report");
      }

      alert("Report saved successfully!");

      console.log("Saved report:", data.report);

    } catch (error) {
      console.error(error);
      alert("Error saving report");
    }
  };
  return (
    <div className="report-container">
      <div className="report-header">
        <h1 style={{ color: 'red', fontFamily: 'Comic-Neue,cursive', fontWeight: 'bolder' }}>
          WAKEFEILD INSPECTION SERVICES PAKISTAN
          <br />
          (PRIVATE) LIMITED
        </h1>

        <h2 style={{ color: 'red', fontFamily: 'Comic-Neue,cursive', fontWeight: 'bolder' }}>S D T / WEIGHBRIDGE (TRAILER-WISE) REPORT</h2>
      </div>

      <div className="report-section" >
        <center>
          <h3 style={{ color: 'red', fontFamily: 'Comic-Neue,cursive', fontWeight: 'bolder' }}>Report Information</h3>
        </center>
        <div className="form-grid">
          <label style={{ color: 'red' }}>
            CI No.
            <input
              type="text"
              name="ciNo"
              value={report.ciNo}
              onChange={handleReportChange}
              placeholder="Enter CI No."
            />
          </label>

          <label style={{ color: 'red' }}>
            Invoice No.
            <input
              type="text"
              name="invoiceNo"
              value={report.invoiceNo}
              onChange={handleReportChange}
              placeholder="Enter Invoice No."
            />
          </label>

          <label style={{ color: 'red' }}>
            Seller
            <input
              type="text"
              name="seller"
              value={report.seller}
              onChange={handleReportChange}
              placeholder="Enter Seller"
            />
          </label>

          <label style={{ color: 'red' }}>
            Buyer
            <input
              type="text"
              name="buyer"
              value={report.buyer}
              onChange={handleReportChange}
              placeholder="Enter Buyer"
            />
          </label>

          <label style={{ color: 'red' }}>
            Consignment
            <input
              type="text"
              name="consignment"
              value={report.consignment}
              onChange={handleReportChange}
              placeholder="Enter Consignment"
            />
          </label>

          <label style={{ color: 'red' }}>
            Date of Attendance
            <input
              type="date"
              name="dateOfAttendance"
              value={report.dateOfAttendance}
              onChange={handleReportChange}
            />
          </label >

          <label style={{ color: 'red' }}>
            Place of SDT
            <input
              type="text"
              name="placeOfSdt"
              value={report.placeOfSdt}
              onChange={handleReportChange}
              placeholder="Enter Place of SDT"
            />
          </label>

          <label style={{ color: 'red' }}>
            Weighbridge Name
            <input
              type="text"
              name="weighbridgeName"
              value={report.weighbridgeName}
              onChange={handleReportChange}
              placeholder="Enter Weighbridge Name"
            />
          </label>
        </div>
      </div>

      <div className="report-section">
        <div className="section-title">
          <h3 style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Trailer / Vehicle Details</h3>

          <button
            type="button"
            className="button button--add"
            onClick={addVehicle}
          >
            + Add Vehicle
          </button>
        </div>
        <div className="vehicle-search">
          <div className="search-box">
            <span className="search-icon">⌕</span>

            <input
              type="text"
              value={vehicleSearch}
              onChange={(e) => setVehicleSearch(e.target.value)}
              placeholder="Search vehicle, container, lot, seal or driver contact..."
            />

            {vehicleSearch && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setVehicleSearch('')}
              >
                ×
              </button>
            )}
          </div>

          <div className="search-result">
            Showing {filteredVehicles.length} of {vehicles.length} vehicles
          </div>
        </div>
        <div className="table-wrapper">
          <table className="vehicle-table">
            <thead>
              <tr>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>S.No.</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Vehicle No.</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Container No.</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Bales as per Inv.</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Bales Found</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Short / Excess</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Marks / Lot No.</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Seal No.</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Net Weight (Kgs)</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Driver Contact #</th>
                <th style={{ color: 'red', fontFamily: 'Comic-Neue,cursive' }}>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredVehicles.length === 0 ? (
                <tr>
                  <td colSpan="11" className="no-results">
                    No vehicles found for "{vehicleSearch}"
                  </td>
                </tr>
              ) : (
                filteredVehicles.map((vehicle) => {
                  const originalIndex = vehicles.indexOf(vehicle)

                  return (
                    <tr key={originalIndex}>
                      <td>{originalIndex + 1}</td>

                      <td>
                        <input
                          type="text"
                          name="vehicleNo"
                          value={vehicle.vehicleNo}
                          onChange={(e) =>
                            handleVehicleChange(originalIndex, e)
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="text"
                          name="containerNo"
                          value={vehicle.containerNo}
                          onChange={(e) =>
                            handleVehicleChange(originalIndex, e)
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="number"
                          name="balesAsPerInvoice"
                          value={vehicle.balesAsPerInvoice}
                          onChange={(e) =>
                            handleVehicleChange(originalIndex, e)
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="number"
                          name="balesFound"
                          value={vehicle.balesFound}
                          onChange={(e) =>
                            handleVehicleChange(originalIndex, e)
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="text"
                          value={calculateShortExcess(
                            vehicle.balesAsPerInvoice,
                            vehicle.balesFound
                          )}
                          readOnly
                        />
                      </td>

                      <td>
                        <input
                          type="text"
                          name="marksLotNo"
                          value={vehicle.marksLotNo}
                          onChange={(e) =>
                            handleVehicleChange(originalIndex, e)
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="text"
                          name="sealNo"
                          value={vehicle.sealNo}
                          onChange={(e) =>
                            handleVehicleChange(originalIndex, e)
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="number"
                          name="netWeight"
                          value={vehicle.netWeight}
                          onChange={(e) =>
                            handleVehicleChange(originalIndex, e)
                          }
                        />
                      </td>

                      <td>
                        <input
                          type="tel"
                          name="driverContact"
                          value={vehicle.driverContact}
                          onChange={(e) =>
                            handleVehicleChange(originalIndex, e)
                          }
                        />
                      </td>

                      <td>
                        <button
                          type="button"
                          className="delete-button"
                          onClick={() => removeVehicle(originalIndex)}
                          disabled={vehicles.length === 1}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

     <div className="report-actions">

  <button
    type="button"
    className="button button--save"
    onClick={saveReport}
  >
    💾 Save Report
  </button>

  <button
    type="button"
    className="button button--excel"
    onClick={exportReport}
  >
    📊 Download Excel
  </button>

</div>
    </div>
  )
}

export default Form