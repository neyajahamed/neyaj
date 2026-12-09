<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#250c80" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <link rel="manifest" href="command-finder.webmanifest" />
  <link rel="apple-touch-icon" href="univeso-logo.png" />
  <title>Command Finder</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
      background-color: #e9e2e2;
      color: #1d2433;
    }

    .app-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
      padding: 16px 24px;
      background: #fff;
      border-bottom: 1px solid #d8dce5;
    }

    .app-logo {
      width: min(260px, 28vw);
      height: auto;
      object-fit: contain;
    }

    .app-title {
      flex: 1;
      text-align: center;
      font-size: clamp(20px, 3vw, 30px);
      font-weight: bold;
      color: #250c80;
    }

    .app-contact {
      max-width: 240px;
      text-align: right;
      font-size: 13px;
      line-height: 1.45;
      color: #333;
    }

    .content {
      padding: 20px;
      text-align: center;
      margin: 0 auto;
      width: min(1200px, calc(100% - 32px));
      box-sizing: border-box;
      background-color: white;
      border-radius: 10px;
      box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
    }

    .navbar {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-bottom: 20px;
      align-items: center;
    }

    .navbar label {
      font-weight: bold;
      margin-right: 5px;
    }

    .navbar select {
      min-width: 220px;
      max-width: 100%;
      padding: 10px 15px;
      font-size: 16px;
      color: white;
      background-color: #250c80;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      outline: none;
    }

    .navbar select option {
      color: black;
      background-color: white;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }

    table,
    th,
    td {
      border: 1px solid #110f0f;
    }

    th,
    td {
      padding: 8px;
      text-align: left;
    }

    th {
      background-color: #0073e6;
      color: white;
    }

    .download-btn {
      margin-top: 20px;
      padding: 10px 20px;
      font-size: 16px;
      color: white;
      background-color: #200b58;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      outline: none;
    }

    .download-btn:hover {
      background-color: #0c0909;
    }

    .copy-btn {
      margin-left: 10px;
      padding: 4px 8px;
      font-size: 12px;
      background-color: #0073e6;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    #modelCommands {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }

    #modelCommands > div {
      max-width: 100%;
      overflow: hidden;
    }

    #modelCommands img {
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }

    #modelCommands table {
      min-width: 700px;
    }

    #installAppBtn {
      display: none;
      margin: 0 auto 14px;
      padding: 10px 16px;
      border: 0;
      border-radius: 6px;
      color: white;
      background: #250c80;
      font-weight: bold;
      cursor: pointer;
    }

    /* Mobile Styles */
    @media only screen and (max-width: 768px) {
      .app-header {
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 12px;
        padding: 12px;
      }

      .app-logo {
        width: 110px;
      }

      .app-title {
        min-width: 160px;
        font-size: 21px;
      }

      .app-contact {
        order: 3;
        width: 100%;
        max-width: none;
        text-align: center;
        font-size: 12px;
      }

      .content {
        width: calc(100% - 16px);
        padding: 10px;
        border-radius: 8px;
      }

      .navbar {
        display: grid;
        grid-template-columns: 1fr;
        gap: 6px;
        text-align: left;
      }

      .navbar label {
        margin-top: 5px;
      }

      .navbar select {
        width: 100%;
        min-width: 0;
        font-size: 15px;
      }

      .download-btn {
        width: 100%;
      }
    }
  </style>
</head>

<body>
  <header class="app-header">

    <img class="app-logo" src="univeso-logo.png" alt="Lumens Command Finder logo">


    <div class="app-title">
      Command Finder<br>
      <span style="font-size: 12px; font-weight: normal; color: #666;">Design by Neyaj</span>
    </div>


    <div class="app-contact">
      <strong>Any help Contact us<br>Name:</strong> MD Neyaj<br>
      <strong>Mobile:</strong> 9069889774<br>
      <strong>Email:</strong> Neyaj.pmkvy@gmail.com
    </div>
  </header>





  <div class="content" id="commandFinder">
    <button id="installAppBtn" type="button">Add Command Finder to Home Screen</button>
    <div class="navbar">
      <label for="lumens">Lumens Model:</label>
      <select id="lumens" onchange="handleLumensChange(this)">
        <option value="">--Select Lumens Model--</option>
        <option value="VC-B30U">VC-B30U</option>
        <option value="VC-B50U">VC-B50U</option>
        <option value="VC-A50P">VC-A50P</option>
        <option value="VC-A51P">VC-A51P</option>
        <option value="VC-A53">VC-A53</option>
        <option value="VC-A61P">VC-A61P</option>
        <option value="VC-A62">VC-A62</option>
        <option value="VC-A71P">VC-A71P</option>
        <option value="VC-TR40">VC-TR40</option>
        <option value="VC-TR41">VC-TR41</option>
        <option value="VC-TR30">VC-TR30</option
    
        <option value="VC-TR60A">VC-TR60A</option>
        <option value="VC-TR60">VC-TR60A</option>
        <option value="VC-TR60">VC-TR60</option>
        <option value="VC-TR61">VC-TR61</option>
        <option value="VC-R30">VC-R30</option>
        <option value="VC-R31">VC-R31</option>
        <option value="PS-753">PS-753</option>
        <option value="CL-511">CL-511</option>
        <option value="LC-100">LC-100</option>
        <option value="LC-200">LC-200</option>
        <option value="LC-300">LC-300</option>
        <option value="Lumens N60D">Lumens N60D</option>
        <option value="Lumens N40E">Lumens N40E</option>
        <option value="CamConnectPro">CamConnectPro</option>
      </select>

      <label for="cypress">Cypress Model:</label>
      <select id="cypress" onchange="handleCypressChange(this)">
        <option value="">--Select Cypress Model--</option>
        <option value="CSC-VPR-3420">CSC-VPR-3420</option>
        <option value="CLUX-2HPIP">CLUX-2HPIP</option>
        <option value="CPLUS-V4H2HPIP">CPLUS-V4H2HPIP</option>
        <option value="CPLUS-V4H4HPA">CPLUS-V4H4HPA</option>
        <option value="CPLUS-V8H8HPA">CPLUS-V8H8HPA</option>
        <option value="CPLUS-V4H2HUSB">CPLUS-V4H2HUSB</option>
        <option value="CPLUS-V32USB-c">CPLUS-V32USB-c</option>
        <option value="CPLUS-V4H2HA">CPLUS-V4H2HA</option>
        <option value="USB-SW-MX-422">USB-SW-MX-422</option>
        <option value="CDPS-P311R">CDPS-P311R</option>
      </select>

      <label for="other">Other Models:</label>
      <select id="other" onchange="handleOtherChange(this)">
        <option value="">--Select Other Model--</option>
        <option value="DAP-0808-DSP">DAP-0808-DSP</option>
        <option value="DAP-0404-DSP">DAP-0404-DSP</option>

        <option value="Samsung-QM-72C">Samsung-QM-72C</option>
        <option value="BXB-FCS-6350">BXB-FCS-6350</option>
        <option value="KRAMER EXT3-21-XR-TR">KRAMER EXT3-21-XR-TR</option>
        <option value="Sennheiser TCC2">Sennheiser TCC2</option>
        <option value="Lindy 8x8 Matrix Switcher 4K 60Hz Lindy No. 38334">Lindy 8x8 Matrix Switcher 4K 60Hz Lindy No. 38334</option>
        <option value="AudioTechnica DSP ATDM-0604a">AudioTechnica DSP ATDM-0604a</option>

      </select>
    </div>

    <div id="modelCommands">
      <p>Select a model to see the commands.</p>
    </div>

    <button class="download-btn" id="pdfDownloadBtn" style="display:none;" onclick="downloadPDF()">Download PDF</button>
  </div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.25/jspdf.plugin.autotable.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>

  <script>
    let deferredInstallPrompt = null;

    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      deferredInstallPrompt = event;
      document.getElementById('installAppBtn').style.display = 'block';
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      document.getElementById('installAppBtn').style.display = 'none';
    });

    document.getElementById('installAppBtn').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('installAppBtn').style.display = 'none';
    });

    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      window.addEventListener('load', () => navigator.serviceWorker.register('command-finder-sw.js'));
    }

    function createCommandCell(command) {
      return `${command} <button class="copy-btn" onclick="copyToClipboard('${command}')">Copy</button>`;
    }

    function saveSelectedModel(select) {
      if (!select.value) return;
      localStorage.setItem('commandFinderSelectedModel', JSON.stringify({
        category: select.id,
        model: select.value
      }));
    }

    function restoreSelectedModel() {
      const saved = JSON.parse(localStorage.getItem('commandFinderSelectedModel') || 'null');
      if (!saved || !saved.category || !saved.model) return;
      const select = document.getElementById(saved.category);
      if (!select || !Array.from(select.options).some(option => option.value === saved.model)) return;
      select.value = saved.model;
      select.dispatchEvent(new Event('change'));
    }

    window.addEventListener('DOMContentLoaded', restoreSelectedModel);

    function handleLumensChange(select) {
      saveSelectedModel(select);
      const val = select.value;
      const output = document.getElementById('modelCommands');
      let html = '';

      if (val === 'VC-A50P') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        
        <img src="VC-A50P.png" alt="VC-A50P" width="700PX" height="auto" style="max-height: 350px;">
        </div>

                <table>
                    
                  <tr>
                 <th style="text-align: center; font-weight: bold; font-size: 25px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; font-size: 25px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; font-size: 25px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Power off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td><td></td></tr>
                    <tr><td>Power off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td>
                        <td></td></tr>
                    <tr><td>Pan-Tilt left</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 vv ww 01 03 FF')}</td>
                        <td>  Example: 01 00 00 09 00 00 00 01 81 01 06 01 vv ww 01 03 FF VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                     <tr><td>Pan-tilt right</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 02 03 02 03 FF')}</td>
                      <tr><td> Pan tilt stop</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 05 04 03 03 FF')}</td> 
                        <tr><td>Mirror Normal</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 01 FF FF')}</td> 
                        <tr><td>Mirror</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 02 FF')}</td> 
                        <tr><td>Filip</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 03 FF')}</td> 
                        <tr><td>Mirrr+Flip </td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 04 FF')}</td>
                        <tr><td>wide Zoom</td><td>01 ${createCommandCell('00 00 06 00 00 00 01 81 01 04 07 03 FF')}</td>
                        <tr><td>Zoom tilt</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 02 FF')}</td>
                        <tr><td>Zoom stop</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 00 FF')}</td>
                        <tr><td>Cam picture effect off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 00 FF')}</td>
                        <tr><td>Cam picture effect neg art</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 02 FF')}</td>
                        <tr><td>Cam picture effect B&w</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 04 FF')}</td>
                         <tr><td>System Manu on</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 06 06 02 FF')}</td>
                         <tr><td>System Manu off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 03 FF')}</td>
                </table>`;

         } else if (val === 'VC-B50U') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-B50U <BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-A61P.png" alt="VC-A61P" width="700PX" height="auto" style="max-height: 350px;">
        </div>
                <table>
                  <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>

                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                   <tr><td>POWER ON</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 00 02 FF')}</td><td></td></tr>
         <tr><td>POWER OFF</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 00 03 FF')}</td><td></td></tr>  
         <tr><td>UP</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 01 FF')}</td><td>
          Example : 01 00 00 09 00 00 00 02 81 01 06 01 vv ww 03 01 FF<br> VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br>
           WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>
              
         <tr><td>DOWN</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 02 FF')}</td><td>
          Example: 01 00 00 09 00 00 00 02 81 01 06 01 vv ww 03 02 FF<br> VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br>
           WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

          <tr><td>LEFT</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 06 01 03 FF')}</td><td>
            Example : 01 00 00 09 00 00 00 02 81 01 06 01 vv ww 01 03 FF<br> VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br>
           WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

          <tr><td>RIGHT</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 02 03 FF')}</td><td>
            Example: 01 00 00 09 00 00 00 02 81 01 06 01 vv ww 02 03 FF <br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br>
             WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

          <tr><td>PAN TILT STOP</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 00 00 03 03 FF')}</td><td></td></tr> 
          <tr><td>ZOOM IN (standard speed) </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 07 02 FF')}</td><td></td></tr> 
          <tr><td>ZOOM OUT (standard speed)</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 07 03 FF')}</td><td></td></tr> 
          <tr><td>Zoom  IN (Variable Speed)</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 07 22 FF')}</td><td>Example :01 00 00 09 00 00 00 02 81 01 04 07 2P FF <br>P=0 (Low) ~ 7 (High)</td></tr> 
          <tr><td>Zoom- OUT (Variable Speed</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 07 32 FF')}</td><td>Example: 01 00 00 09 00 00 00 02 81 01 04 07 3p FF <br>p=0 (Low) ~ 7 (High)</td></tr> 
          <tr><td>ZOOM STOP</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 07 00 FF')}</td><td></td></tr>   
          
          <tr><td>PRESET SET</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 01 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 04 3F 01 PP FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)</td></tr>
                    
           <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 02 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 04 3F 02 PP FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)</td></tr> 
          
          <tr><td>IR ON</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 08 02 FF')}</td><td></td></tr>
          <tr><td>IR OFF</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 08 03 FF')}</td><td></td></tr>
          <tr><td>FACTORY RESET SOFT </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 03 00 FF')}</td><td>Reset camera setting</td></tr>
          <tr><td>FACTORY RESET HARD</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 03 01 FF')}</td><td>Reset camera and network setting</td></tr>
                </table>`;

      }
       else if (val === 'VC-A51P') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-A51P <BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-A50P.png" alt="VC-A50P" width="700PX" height="auto" style="max-height: 350px;">
        </div>

                <table>
                  <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>

                  <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                    <tr><td>Camera Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Camera Power Off (Standby)</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom in</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom out</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 01 00 00 06 00 00 00 01 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>Pan tilt up Direct</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 0c 0c 03 01 FF')}</td><td></td></tr>
                    <tr><td>Pan tilt Down Direct</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Pan-Tilt Drive UP</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 04 05 03 01 FF')}</td>
                        <td>  Example: 01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 01 FF VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                        <tr><td>Pan-Tilt Drive UP</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 04 05 03 01 FF')}</td>
                        <td>  Example: 01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 01 FF VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                        <tr><td>Pan-Tilt Drive Down</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 04 06 03 02 FF')}</td>
                        <td>  Example: 01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 02 VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                        <tr><td>CAM Left</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 05 04 01 03 FF')}</td>
                        <td>  Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 01 03 FFVV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                        <tr><td>PAN TILT L&R STOP</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 05 04 03 03 FF')}</td><td></td></tr>
                        <tr><td>CAM Right</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 07 05 02 03 FF')}</td>
                        <td>  Example: 01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 01 FF VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                        <tr><td>PPRESET SET</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 01 02 FF')}</td>
                        <td>  Example: 01 00 00 07 00 00 00 01 81 01 04 3F 02 pp FF pp: Memory Number (pp: 0x00 to 0x7F) (* Preset address: 0~127) <br>(* Preset address: 0 mapping preset 1 on webpage and remote)</td></tr>
                        <tr><td>Preset Recoll</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 02 02 FF')}</td>
                        <td> Example: 01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 01 FF pp: Memory Number (pp: 0x00 to 0x7F) (* Preset address: 0~127) (* Preset address: 0 mapping preset 1 on webpage and remote)</td></tr>
                    <tr><td>Mirrir Noramal</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 01 FF')}</td><td></td></tr>
                    <tr><td>mirrir</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 02 FF')}</td><td></td></tr>
                    <tr><td>Flip</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 03 FF')}</td><td></td></tr>
                    <tr><td>Mirrr+Flip</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 04 FF')}</td><td></td></tr>
                    <tr><td>Cam picture effect of</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 00 FF')}</td><td></td></tr>
                    <tr><td>Cam picture effect neg</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 02 FF')}</td><td></td></tr>
                    <tr><td>Cam picture effect B&w</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 04 FF')}</td><td></td></tr>
                    <tr><td>Menu on</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 06 06 02 FF')}</td><td></td></tr>
                    <tr><td>Manu off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 06 06 03 FF')}</td><td></td></tr>
                    <tr><td>IR OFF</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 06 08 03 FF')}</td><td></td></tr>
                    <tr><td>IR On</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 06 08 02 FF')}</td><td></td></tr>
                    <tr><td>System Factory Reset</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 03 00 FF')}</td><td></td></tr>
                    <tr><td>CAM_HARDWARE_FACTORY</td><td>${createCommandCell('01 00 00 05 00 00 00 01 81 01 CD 01 FF')}</td><td></td
                </table>`;
      } else if (val === 'VC-A61P') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-A61P <BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-A61P.png" alt="VC-A61P" width="700PX" height="auto" style="max-height: 350px;">
        </div>
                <table>
                  <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>

                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Power off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td><td></td></tr>
                     <tr><td>Pan tilt up Direct</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 0c 0c 03 01 FF')}</td><td></td></tr>
                    <tr><td>Pan tilt Down Direct</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 0c 0c 03 02 FF')}</td><td></td></tr>
                    <tr><td>Pan-Tilt Drive Left</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 02 03 01 03 FF')}</td>
                    <td>  Example: 01 00 00 09 00 00 00 01 81 01 06 01 vv ww 01 03 FF<br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                    <tr><td>Pan-Tilt Drive Right</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 02 03 02 03 FF')}</td>
                    <td>  Example:01 00 00 09 00 00 00 01 81 01 06 01 vv ww 02 03 FF<br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                     <tr><td>Pan-Tilt Drive up</td><td${createCommandCell('>01 00 00 09 00 00 00 02 81 01 06 01 02 04 03 01 FF')}</td>
                    <td>  Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 01 FF<br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                    <tr><td>Pan-Tilt Drive Down</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 06 03 02 FF')}</td>
                    <td>  Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 02 FF<br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed) <br> WW: Tilt Speed 0x01 (low speed) to 0x18 (high speed)</td></tr>
                    
                    <tr><td>Pan tilt Stop</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 02 04 03 03 FF')}</td><td></td></tr>
                    <tr><td>Preset set</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 01 02 FF')}</td>
                    <td>  Example:01 00 00 07 00 00 00 01 81 01 04 3F 11 pp FF<br>pp: Memory Number (pp: 0x00 to 0x7F)(* Preset address: 0~127)</td></tr>
                     <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 02 02 FF')}</td>
                    <td>  Example:01 00 00 07 00 00 00 01 81 01 04 3F 12 pp FF<br>pp: Memory Number (pp: 0x00 to 0x7F)(* Preset address: 0~127)</td></tr>
                     
                                              
                    <tr><td>Zoom in</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom Out</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>Mirrer Normal</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 01 FF')}</td><td></td></tr>
                    <tr><td>Mirrer</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 02 FF')}</td><td></td></tr>
                    <tr><td>Flip</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 03 FF')}</td><td></td></tr>
                    <tr><td>Mirrr+Flip </td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 61 04 FF')}</td><td></td></tr>
                    <tr><td>Cam picture effect off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 00 FF')}</td><td></td></tr>
                    <tr><td>Cam picture effect neg art</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 02 F')}F</td><td></td></tr>
                    <tr><td> Cam picture effect B&w</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 63 04 FF')}</td><td></td></tr>
                    <tr><td>System manu on</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 06 06 02 FF')}</td><td></td></tr>
                    <tr><td>System manue off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 06 06 03 FF')}</td><td></td></tr>
                    <tr><td>IR on</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 06 08 02 FF')}</td><td></td></tr>
                    <tr><td>IR OFF</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 06 08 03 FF')}</td><td></td></tr>
                    <tr><td>System Factory Reset User</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 3F 03 00 FF')}</td><td></td></tr>
                    <tr><td>System Factory Reset Hard</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 3F 03 01 FF')}</td><td></td></tr>
                    
                </table>`;
      }
      else if (val === 'VC-A71P') {
        html = `
       <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-A71P <BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-A61P.png" alt="VC-A61P" width="700PX" height="auto" style="max-height: 350px;">
        </div>
                <table>
                  <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>


                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>


                    <tr><td>Cam power off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td><td></td></tr>
                    <tr><td>Cam power on</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                   
                     <tr><td>Preset set</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 01 04 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 01 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)
                    </td></tr>
                     <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 02 45 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 02 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)
                    </td></tr>
                    
                  

                     <tr><td>Right </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04  06 02 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 02 03 FF <br>VV: Pan Speed 0x01 (Low) ~ 0x18                                                 
                     (High) WW: Tilt Speed 0x01 (Low) ~ 0x18 (High)</td></tr>

                     <tr><td>Left </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 06 01 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 01 03 FF <br>VV: Pan Speed 0x01 (Low) ~ 0x18                                                 
                     (High) WW: Tilt Speed 0x01 (Low) ~ 0x18 (High)</td></tr>
                      
                     <tr><td>Down</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 06 08 03 02 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 02 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 
                      (High) WW: Tilt Speed 0x01 (Low) ~0x18 (High)</td></tr>  
                    
                     <tr><td>UP</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 05 07 03 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 01 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18(High) WW: Tilt Speed 0x01 (Low) ~ 0x18 (High) </td></tr> 

                    <tr><td>Home</td><td>${createCommandCell('01 00 00 05 00 00 00 01 81 01 06 04 FF')}</td>
                    <td>Go to home Position</td>
                     <tr><td>Pan tilt Stop</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 00 00 03 03 FF')}</td><td></td></tr>
                     <tr><td>Tally lamip</td><td>${createCommandCell('01 00 00 08 00 00 00 01 81 01 7E 01 0A 01 0p FF')}</td>
                    <td>Example:p:0=Red-Off / Green-Off<br>4=Red-On (Low)<br>5=Red-On (High),<br>6= Green-On, (High)<br>7= Green-On, (Low) </td></tr>
                    <tr><td>Tally light off</td><td>${createCommandCell('01 00 00 08 00 00 00 01 81 01 7E 01 0A 01 00 FF')}</td><td></td></tr>
                    <tr><td>Tally Lamp On</td><td>${createCommandCell('01 00 00 08 00 00 00 01 81 01 7E 01 0A 01 04 FF')}</td><td></td></tr>
                    <tr><td>Zoom in</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom out</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset (Soft)</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 03 00 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset (Hard)</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 03 01 FF')}</td><td></td></tr>

                </table>`;
      }
      else if (val === 'VC-B30U') {
        html = `
       <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        
        <img src="VC-B30u.png" alt="VC-B30U" width="1000PX" height="auto" style="max-height: 500px;">
         <img src="VC-B30U-1.png" alt="VC-B30U-1" width="800PX" height="auto" style="max-height: 400px;">
        </div>
        <table>
           <tr>
                 <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Function</th>
                 <th style="text-align: center; font-weight: bold;font-size: 25px; color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
                 </tr>


                 
                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

            <tr><td>Cam Power Off</td><td>${createCommandCell('81 01 04 00 03 FF ')}</td><td></td></tr>

            <tr><td>Cam Power On</td><td>${createCommandCell('81 01 04 00 02 FF ')}</td><td></td></tr>

            <tr><td>Cam Up</td><td>${createCommandCell('81 01 06 01 02 04 03 01 FF')}</td><td>
              Example 8x 01 06 01 VV WW 03 01 FF<br>
               VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br>
               WW: Tilt Speed 0x01 (low speed) to 0x18 (highspeed)
                 </td></tr>
            
               
               
                
            <tr><td>Pantilt Stop</td><td>${createCommandCell('81 01 06 01 02 04 03 03 FF')}</td><td></td></tr>
            <tr><td>Cam Zoom in</td><td>${createCommandCell('81 01 04 07 02 FF ')}</td><td></td></tr>
            <tr><td>Cam Zoom out</td><td>${createCommandCell('81 01 04 07 03 FF')}</td><td></td></tr>
            <tr><td>Cam Zoom Stop</td><td>${createCommandCell('81 01 04 07 00 FF')}</td><td></td></tr>
           

            <tr><td>Preset Set </td><td>${createCommandCell('81 01 04 3F 01 pp FF ')}</td><td>Example: pp: Memory Number (pp: 0x00 To 0x7F)</td></tr>
            <tr><td>Preset Recall </td><td>${createCommandCell('81 01 04 3F 02 pp FF ')}</td><td>Example: pp: Memory Number (pp: 0x00 To 0x7F) </td></tr>
            <tr><td>IR ON</td><td>${createCommandCell('81 01 06 08 02 FF')}</td><td></td></tr>
            <tr><td>IR OFF</td><td>${createCommandCell('81 01 06 08 03 FF')}</td><td></td></tr>
            <tr><td>Factory Reset </td><td>${createCommandCell('81 01 04 3F 03 00 FF')}</td><td>User</td></tr>
            <tr><td>Factory Reset </td><td>${createCommandCell('81 01 04 3F 06 00 FF')}</td><td>Hard</td></tr>
            

        </table>`;
      } else if (val === 'VC-A53') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        
        <img src="VC-A53.jpg" alt="VC-A53" width="1500PX" height="auto" style="max-height: 1000px;">
        </div>
                <table>
                   <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>

                     <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>   

                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Power off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td><td></td></tr>
                    <tr><td>Cam left </td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 04 04 01 03 FF')}</td><td>
                      Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 01 03 FF<br>
                      VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br>
                      WW: Tilt Speed 0x01 (Low) ~ 0x18 (High)
                      </td></tr>
                      <tr><td>Cam right</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 04 04 02 03 FF')}</td><td>
                      Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 02 03 FF<br>
                      VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br>
                      WW: Tilt Speed 0x01 (Low) ~ 0x18 (High)
                      </td></tr>
                     <tr><td>cam UP</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 04 04 03 01 FF')}</td><td>
                      Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 03 01 FF<br>
                      VV: Pan Speed 0x01 (Low) ~ 0x18 (High) <br>
                      WW: Tilt Speed 0x01 (Low) ~ 0x18 (High)
                      </td></tr>
                     <tr><td>Cam down</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 04 04 03 02 FF')}</td><td>
                      Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 03 02 FF<br>
                     VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br> 
                      WW: Tilt Speed 0x01 (Low) ~ 0x18 (High)
 
                      </td></tr>
                    <tr><td>Pan up, down & L R stop</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 00 00 03 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom in</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 02 FF')}<td></td></tr>
                    <tr><td>Zoom out</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 03 FF')}<td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>Cam Preset Set </td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 01 02 FF')}</td>
                    <td>Example: 01 00 00 07 00 00 00 01 81 01 04 3F 01 pp FF<br>pp: Memory Number 0x00 ~ 0x7F <br>(* Preset address range: 0 ~ 127)</td></tr>
                    <tr><td>Cam Preset Recall</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 02 02 FF')}</td>
                    <td>Example: 01 00 00 07 00 00 00 01 81 01 04 3F 02 pp FF<br>pp: Memory Number 0x00 ~ 0x7F <br>(* Preset address range: 0 ~ 127)</td></tr>
                    <tr><td> Cam IR ID Set</td><td>${createCommandCell('01 00 00 06 00 00 00 01 8101 06 0A 04 FF')}</td>
                    <td>Example: 01 00 00 06 00 00 00 01 8101 06 0A ID FF<br>1=ID1, 2=ID2, 4=ID3</td></tr>
                    <tr><td>Cam IR ID Off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 06 08 03 FF')}</td><td></td></tr>
                    <tr><td>Cam Hard Reset</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 03 01 FF  ')}</td><td></td></tr>
                    <tr><td>Cam Soft Reset</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 03 00 FF')}</td><td></td></tr>
                </table>`;
      } else if (val === 'VC-A62') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-A62 <BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-A61P.png" alt="VC-A61P" width="700PX" height="auto" style="max-height: 350px;">
        </div>
                <table>
                  <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>


                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 05 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Power off</td><td>${createCommandCell('01 00 00 05 81 01 04 00 03 FF')}</td><td></td></tr>
                </table>`;

      }
      else if (val === 'VC-TR30') {
        html = `
         <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-TR30 <BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-TR30.png" alt="VC-TR30" width="700PX" height="auto" style="max-height: 350px;">
        </div>
                <table>
                    <tr>
                   <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Funcation</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>


                  <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>



                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Power Off</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 00 03 FF')}</td><td></td></tr>

                    <tr><td>Preset set</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 3F 01 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 02 81 01 04 3F 01 PP FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)
                    </td></tr>

                    <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 02 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 02 PP FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)
                    </td></tr>

                    <tr><td>Preset set</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 11 30 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 11 PP FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 128~255)
                    </td></tr>

                    <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 12 30 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 12 PP FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 128~255)
                    </td></tr>

                    <tr><td>Left </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 02 02 01 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 01 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>Right</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 02 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 02 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>UP</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 06 06 03 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 01 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>DOWN</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 06 06 03 02')} </td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 03 02 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                    
                    <tr><td>Tracking mode</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 0B 00 01 04 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 0B 00 01 0P FF<br>p: 0=Everywhere,<br>1=Stage,<br>2=Partition,<br>3=Auto Framing,<br>4=Partition Framing</td></tr> 

                    
                     <tr><td>Pan tilt stop</td><td>${createCommandCell('01 00 00 09 00 00 00 0 181 01 06 01 00 00 03 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom in </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom  out</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom stop</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>tracking Start</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 0B 00 00 02 FF')}</td><td></td></tr>
                    <tr><td>Tracking Stop</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 0B 00 00 03 FF')}</td><td></td></tr>
                    <tr><td>IR ON</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 08 02 FF')}</td><td></td></tr>
                    <tr><td>IR OFF</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 08 03 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset(Soft)<br)Reset camera setting/td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 03 00 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset (Hard)<br>Reset camera and network setting</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 03 01 FF')}</td><td></td></tr>

                  


                    
                </table>`;



      } else if (val === 'VC-TR40') {
        html = `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-TR40<BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-TR30.png" alt="VC-TR30" width="700PX" height="auto" style="max-height: 350px;">
        </div>
                <table>
                <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>

                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>


                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 00 03 FF')}</td><td></td></tr>
                    <tr><td>Power Off</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom in</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>

                    <tr><td>Zoom out</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 06 00 00 00 0181 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>DHCP on</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 7C 01 02 FF')}</td><td></td></tr>
                    <tr><td>DHCP off</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 7C 01 03 FF')}</td><td></td></tr>
                    <tr><td>Camera IR on </td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 06 08 02 FF')}</td><td></td></tr>
                   

                    <tr><td>TRACKING Sensitivity </td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 0B 00 02 02 FF')}</td>
                    
                     <tr><td>Tracking ON </td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 0B 00 00 02 FF')}</td>
                      
                      <tr><td>Tracking OFF </td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 0B 00 00 03 FF')}</td>

                         <tr><td>Preset set</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 01 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 04 3F 01 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 128~255)
                    </td></tr>

                     <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 02 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 04 3F 02 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 128~255)
                    </td></tr>

                     <tr><td>Pan-tilt Drive (Down)</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 01 01 03 02 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 03 02 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                       <tr><td>Pan-tilt Drive (UP) </td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 01 01 03 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 03 01 FF <br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                       WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>                                                    
                      

                       <tr><td>Pan-tilt Drive (LEFT)</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 01 01 01 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 01 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                       <tr><td>Pan-tilt Drive (RIGHT)</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 01 01 02 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 02 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>




                    <tr><td>PTZ Stop </td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 01 01 03 03 FF')}</td><td></td></tr>

                    <tr><td>Factory Reset (Hard)</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 03 01 FF')}</td><td></td></tr>

                    <tr><td>Factory Reset (soft) </td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 03 00 FF')}</td><td></td></tr>

                

                </table>`;

      } else if (val === 'VC-TR41') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        
        <img src="VC-A53.jpg" alt="VC-A53.jpg" width="1920PX" height="auto" style="max-height: 700px;">
        </div>
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Remark</th>
            </tr>
            <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

            <tr><td>Power On</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 00 03 FF')}</td><td></td></tr>
                    <tr><td>Power Off</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom in</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>

                    <tr><td>Zoom out</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 06 00 00 00 0181 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>DHCP on</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 7C 01 02 FF')}</td><td></td></tr>
                    <tr><td>DHCP off</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 7C 01 03 FF')}</td><td></td></tr>
                    <tr><td>Camera IR on </td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 06 08 02 FF')}</td><td></td></tr>
                   

                    <tr><td>TRACKING Sensitivity </td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 0B 00 02 02 FF')}</td>
                    
                     <tr><td>Tracking ON </td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 0B 00 00 02 FF')}</td>
                      
                      <tr><td>Tracking OFF </td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 0B 00 00 03 FF')}</td>

                         <tr><td>Preset set</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 01 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 01 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 128~255)
                    </td></tr>

                     <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 02 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 02 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 128~255)
                    </td></tr>

                     <tr><td>Pan-tilt Drive (Down)</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 06 01 01 01 03 02 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 06 01 VV WW 03 02 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                       <tr><td>Pan-tilt Drive (UP) </td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 06 01 01 01 03 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 06 01 VV WW 03 01 FF <br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                       WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>                                                    
                      

                       <tr><td>Pan-tilt Drive (LEFT)</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 06 01 01 01 01 03 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 06 01 VV WW 01 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                       <tr><td>Pan-tilt Drive (RIGHT)</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 06 01 01 01 02 03 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 06 01 VV WW 02 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>




                    <tr><td>PTZ Stop </td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 01 01 03 03 FF')}</td><td></td></tr>

                    <tr><td>Factory Reset (Hard)</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 03 01 FF')}</td><td></td></tr>

                    <tr><td>Factory Reset (soft) </td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 03 00 FF')}</td><td></td></tr>
            <!-- More rows can be added here -->
        </table>`;
      } else if (val === 'VC-TR60A') {
        html = `
       <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-TR60A<BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-TR61.png" alt="VC-TR61" width="700PX" height="auto" style="max-height: 350px;">
        </div>
                <table>
                    <tr>

                    


                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>

                   <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 00 02 FF')}</td><td></td></tr>
                    
                    <tr><td>Power Off</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 00 03 FF')}</td><td></td></tr>
                    
                    <tr><td>ZOOM IN</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 07 02 FF')}</td><td></td></tr>

                    <tr><td>ZOOM Out</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>ZOOM Stop</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 07 00 FF')}</td><td></td></tr>



                    <tr><td>RIGHT</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 06 02 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 02 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br> 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>LEFT</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 06 01 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 01 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br> 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>UP</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 03 01 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br> 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>DOWN</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 02 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 03 02 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<br>
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                        <tr><td>STOP</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 00 00 03 03 FF')}</td><td></td></tr>

                      <tr><td>Preset set</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 01 04 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 04 3F 01 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)<br>
                    (*Preset address: 0~128)
                    </td></tr>

                     <tr><td>Preset RECALL</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 02 04 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 04 3F 02 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)<br>
                    (*Preset address: 0~128)</td></tr>
                    

                     <tr><td>HOME POSITAION</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 04 FF')}</td><td></td></tr>

                    <tr><td>VOICE TRACKING ON</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 0B 00 09 02 FF')}</td><td></tr>

                    <tr><td>VOICE TRACKING OFF</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 0B 00 09 03 FF')}</td><td></tr>

                    
                    <tr><td>IR Off</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 08 03 FF')}</td><td></td></tr>
                    <tr><td>IR ON</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 08 02 FF')}</td><td></td></tr>
                    
                    <tr><td>Factory Reset (Soft)</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 03 00 FF')}</td><td></td></tr>
                    <tr><td>Factroy Reset (Hard)</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 03 01 FF')}</td><td></td></tr>
                                                            
                     

                    
                </table>`;

              
      } else if (val === 'VC-TR60') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-TR60<BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-TR61.png" alt="VC-TR61" width="700PX" height="auto" style="max-height: 350px;">
        </div>

                <table>
                    <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>

                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Power Off</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 04 00 03 FF')}</td><td></td></tr>

                    <tr><td>Pan-tilt Drive (RIGHT)</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 06 06 02 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 02 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>Pan-tilt Drive (Left)</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 06 06 01 03 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 VV WW 01 03 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>Pan-tilt Drive (UP)</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 04 04 03 01 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 03 01 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                      <tr><td>Pan-tilt Drive (DOWN)</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 02 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 06 01 VV WW 03 02 FF<br>VV: Pan Speed 0x01 (Low) ~ 0x18 (High) 
                      WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)</td></tr>

                        <tr><td>Pan tilt drive Stop</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 00 00 03 03 FF')}</td><td></td></tr>

                      <tr><td>Preset set</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 01 04 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 01 81 01 04 3F 01 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 128~255)
                    </td></tr>

                     <tr><td>Preset RECALL</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 02 04 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 04 3F 02 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 128~255)</td></tr>
                    

                     <tr><td>Tally Lamp Mode</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 7E 01 0A 01 05 FF')}</td>
                    <td>Example:01 00 00 09 00 00 00 02 81 01 7E 01 0A 01 0p FF<br>p: 0: (Red: OFF Green: OFF)<br> 
                        5: (Red: Highlight Green: OFF) - Tally Lamp must be Enabled <br>
                        6: (Red: OFF Green: Highlight) - Tally Lamp must be Enabled <br>
                        7: (Red: Highlight Green: Highlight) - Tally Lamp must be Enabled</td></tr>

                    tr><td>Tracking Mode</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 0B 00 01 03 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 02 81 01 0B 00 01 0p FF<br>p: 0=Everywhere<br>1=Stage<br>2=Partition<br>3=Auto Framing 
                        </td></tr>


                    <tr><td>Tally Lamp off</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 7E 01 0A 00 03 FF')}</td><td></td></tr>
                    <tr><td>Tally lamp on</td><td>01 00 00 09 00 00 00 01 81 01 7E 01 0A 00 02 FF</td><td></td></tr>

                    <tr><td>IR Off</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 06 08 03 FF')}</td><td></td></tr>
                    <tr><td>IR ON</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 06 08 02 FF')}</td><td></td></tr>
                    <tr><td>Tracking Start</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 0B 00 00 02 FF')}</td><td></td></tr>
                    <tr><td>Tracking Stop</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 0B 00 00 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom IN</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom Out</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset (Soft)</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 3F 03 00 FF')}</td><td></td></tr>
                    <tr><td>Factroy Reset (Hard)</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 03 01 FF')}</td><td></td></tr>
                    
                </table>`;


      } else if (val === 'VC-TR61') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        
        <img src="VC-TR61 Diagram.png" alt="VC-TR61 Diagram" width="1600" height="auto" style="max-height: 220px;">
        </div>

        <table>
                <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                  <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>
            <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 04 00 02 FF')}</td><td></td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 04 00 03 FF')}</td>N/A</td><td></td></tr>
            <tr><td>CAM UP</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 06 06 03 01 FF')}<td>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<BR>
                WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)<BR> EXAMPLE :<br> 01 00 00 09 00 00 00 02 81 01 06 01 vv ww 03 01 FF</td><td></td></tr>

                  <tr><td>Down</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 06 06 03 02 FF')}<td>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<BR>
                WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)<BR> EXAMPLE :<br> 01 00 00 09 00 00 00 02 81 01 06 01 vv ww 03 02 FF</td><td></td></tr>

                  <tr><td>Left</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 06 06 01 03 FF')}<td>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<BR>
                WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)<BR> EXAMPLE :<br>01 00 00 09 00 00 00 02 81 01 06 01 vv ww 01 03 FF</td><td></td></tr>

                  <tr><td>Right</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 06 06 02 03 FF')}<td>VV: Pan Speed 0x01 (Low) ~ 0x18 (High)<BR>
                WW: Tilt Speed 0x01 (Low) ~ 0x14 (High)<BR> EXAMPLE :<br>01 00 00 09 00 00 00 02 81 01 06 01 vv ww 02 03 FF</td><td></td></tr>

                  <tr><td>Preset Set </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 04 3F 01 01 FF')}<td> pp: Memory Number 0x00 ~ 0x7F<br> (* Preset address range : 0 ~ 127)<BR> EXAMPLE :<br> 01 00 00 09 00 00 00 02 81 01 04 3F 01 0P FF</td><td></td></tr>

                  <tr><td>Preset Recall </td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 3F 02 01 FF')}<td>pp: Memory Number 0x00 ~ 0x7F<br> (* Preset address range : 0 ~ 127)<BR> EXAMPLE :<br> 01 00 00 09 00 00 00 02 81 01 06 01 vv ww 03 01 FF</td><td></td></tr>

                     <tr><td>Cam LR Stop</td><td>${createCommandCell('00 00 09 00 00 00 02 81 01 06 01 00 00 03 03 FF')}</td><td></td></tr>

                     <tr><td>Auto Tracking ON</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 0B 00 00 02 FF')}</td><td></td></tr>
                     <tr><td>Auto Tracking OFF</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 0B 00 00 03 FF')}</td><td></td></tr>

                    <tr><td>Auto Framing ON</td><td>${createCommandCell('01 00 00 07 00 00 00 0181 01 0B 04 02 02 FF')}</td><td></td></tr>
                    <tr><td>Auto Framing OFF</td><td>${createCommandCell('01 00 00 07 00 00 00 0181 01 0B 04 02 03 FF')}</td><td></td></tr>
                   

                    <tr><td>Zoom IN</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom Out</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>IR ON</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 06 08 02 FF')}</td><td></td></tr>
                    <tr><td>IR OFF</td><td>${createCommandCell('01 00 00 06 00 00 00 02 81 01 06 08 03 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset </td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 3F 03 00 FF')}</td><td>User: Reset camera setting</td></tr>
                    <tr><td>Factory Reset</td><td>${createCommandCell('01 00 00 07 00 00 00 02 81 01 04 3F 03 01 FF')}</td><td>Hard:Reset camera and network setting </td></tr>
                    

                             
            

            
        </table>`;

      }



      else if (val === 'VC-R30') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-R30 <BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-TR30.png" alt="VC-TR30" width="500" height="auto" style="max-height: 220px;">
        </div>
                <table>
                  <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>

                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>
                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Power Off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td><td>Standby</td></tr>
                    <tr><td>Zoom in</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom out</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>Cam Left</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 06 01 03 FF')}</td>
                                                     <td>Example: 01 00 00 09 00 00 00 01 81 01 06 01 VV WW 01 03 FF<br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br> WW: Tilt Speed 0x01 (low speed) to 0x14 (high speed)</td></tr>
                    <tr><td>Cam right</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 02 03 FF')}</td>
                                                       <td>Example: 01 00 00 09 00 00 00 01 81 01 06 01 VV WW 02 03 FF<br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br>WW: Tilt Speed 0x01 (low speed) to 0x14 (high speed)</td></tr>
                    <tr><td>Cam Up </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 01 FF')}</td>
                    <td>Example: 
                      <br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br>WW: Tilt Speed 0x01 (low speed) to 0x14 (high speed)</td></tr>
                    <tr><td>Cam Down </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 02 FF')}</td>
                    <td>Example: 
                      <br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br>WW: Tilt Speed 0x01 (low speed) to 0x14 (high speed)</td></tr>
                    <tr><td>Preser Set</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 01 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 01 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)
                    </td></tr>
                    <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 02 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 02 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)
                    </td></tr>
                    

                    <tr><td>Pant tilt Stop</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 02 03 03 03 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset Hard</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 03 01 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset Soft</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 03 00 FF')}</td><td></td></tr>
                </table>`;

      }

      else if (val === 'VC-R31') {
        html = `
         <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> VC-R31 <BR>UDP PORT NO. 52381<BR> SERIAL PORT NO. 9600</h2>
        <img src="VC-TR30.png" alt="VC-TR30" width="500" height="auto" style="max-height: 220px;">
        </div>
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Function</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
            </tr>
            
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>
                    <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
                    <tr><td>Power Off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td><td>Standby</td></tr>
                    <tr><td>Zoom in</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 02 FF')}</td><td></td></tr>
                    <tr><td>Zoom out</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 03 FF')}</td><td></td></tr>
                    <tr><td>Zoom Stop</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 07 00 FF')}</td><td></td></tr>
                    <tr><td>Cam Left</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 06 01 03 FF')}</td>
                                                     <td>Example: 01 00 00 09 00 00 00 01 81 01 06 01 VV WW 01 03 FF<br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br> WW: Tilt Speed 0x01 (low speed) to 0x14 (high speed)</td></tr>
                    <tr><td>Cam right</td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 02 03 FF')}</td>
                                                       <td>Example: 01 00 00 09 00 00 00 01 81 01 06 01 VV WW 02 03 FF<br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br>WW: Tilt Speed 0x01 (low speed) to 0x14 (high speed)</td></tr>
                    <tr><td>Cam Up </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 01 FF')}</td>
                                                    <td>Example: 01 00 00 09 00 00 00 02 81 01 06 01 vv ww 03 01 FF
                      <br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br>WW: Tilt Speed 0x01 (low speed) to 0x14 (high speed)</td></tr>
                    <tr><td>Cam Down </td><td>${createCommandCell('01 00 00 09 00 00 00 02 81 01 06 01 04 04 03 02 FF')}</td>
                                                       <td>Example:01 00 00 09 00 00 00 02 81 01 06 01 vv ww 03 02 FF 
                      <br>VV: Pan speed 0x01 (low speed) to 0x18 (high speed)<br>WW: Tilt Speed 0x01 (low speed) to 0x14 (high speed)</td></tr>
                    <tr><td>Preser Set</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 01 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 01 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)
                    </td></tr>
                    <tr><td>Preset Recall</td><td>${createCommandCell('01 00 00 07 00 00 00 01 81 01 04 3F 02 01 FF')}</td>
                    <td>Example:01 00 00 07 00 00 00 01 81 01 04 3F 02 pp FF<br>(PP: Memory Number (pp:0x00 to 0x7F)
                    (*Preset address: 0~127)
                    </td></tr>
                    

                    <tr><td>Pant tilt Stop</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 06 01 02 03 03 03 FF')}</td><td></td></tr>
                    <tr><td>Factory Reset Hard</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 03 01 FF')}</td><td>	Reset camera and network setting</td></tr>
                    <tr><td>Factory Reset Soft</td><td>${createCommandCell('01 00 00 09 00 00 00 01 81 01 04 3F 03 00 FF')}</td><td>Reset camera setting</td></tr>
                
        </table>`;


      }
      else if (val === 'PS-753') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> PS-753<br>TCP-IP Port no 9997<br> SERIAL PORT NO. 9600</h2>
        <img src="PS-753.png" alt="PS-753" width="500" height="auto" style="max-height: 350px;">
        </div>
                <table>
                   <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                  <tr>
                      <td style="font-weight:bold; color:blue;">TCP-IP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9997')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                    <tr><td>Power off</td><td>${createCommandCell('A0 B1 00 00 00 AF')}</td><td></td></tr>
                    <tr><td>Power on</td><td>${createCommandCell('A0 B1 01 00 00 AF')}</td><td></td></tr>
                     <tr><td>Lamp</td><td>A0 C1 P0 00 00 AF</td><td>P1=00: all OFF<br>02: lamp ON<br> 03: backlight ON
                    <br>IR -> Lamp</td></tr>
 
                    <tr><td>Rotate</td><td>${createCommandCell('A0 B4 P5 00 00 AF')}</td><td>P1=00: 0 degree 
                    01 : 180 degree<br>
                    02 : Flip<br>
                    03: Mirror<br>
                    04 : 90 degree<br>
                    05 : 270 degree<br>
                    OSD -> Rotate</td></tr>

                    <tr><td>Freeze</td><td>${createCommandCell('A0 2C 0P 00 00 AF')}</td><td>P1=00 : OFF<br>
                    01 : ON<br>
                    IR -> Freeze  </td></tr>
                  
                    <tr><td>Auto Tune</td><td>${createCommandCell('A0 22 0P 00 00 AF')}</td><td>OSD -> Auto Tune</td></tr>
                    
                     <tr><td>Zoom in</td><td>${createCommandCell('A0 12 01 02 00 AF')}</td><td>P1=00 : -A, follow IR behavior
                     01 : +A, follow IR behavior<br>
                    P2= step unit : 0 - 255</td></tr>
                        <tr><td>Zoom out</td><td>${createCommandCell('A0 12 00 02 00 AF')}</td><td></td></tr>
                     
                    
                </table>`;

      } else if (val === 'CL-511') {
        html = `
       <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> PS-CL-511<br>TCP-IP Port no 9997<br> SERIAL PORT NO. 9600</h2>
        <img src="PS-753.png" alt="PS-753" width="500" height="auto" style="max-height: 350px;">
        </div>
                <table>
      
                    <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">TCP-IP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9997')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>
                    <tr><td>Power: standby</td><td>${createCommandCell('A0 B1 00 00 00 AF')}</td><td>IR→ Power</td></tr>
                    <tr><td>Power: ON</td><td>${createCommandCell('A0 B1 01 00 00 AF')}</td><td>IR→ Power</td></tr>
                    <tr><td>Rotate </td><td>${createCommandCell('A0 B4 02 00 00 AF')}<br>Example:<br>A0 B4 P1 00 00 AF</td><td>P1=00:0 degree<br>
                    01: 180 degree<br>02 : Flip<br>03: Mirror<br>04: 90 degree<br>05: 270 degree<br>OSD -> Rotate</td></tr>
                    
                    <tr><td>Freeze</td><td>${createCommandCell('A0 2C 00 00 00 AF')} <br>Example:<br>A0 2C P1 00 00 AF</td><td>P1=00: OFF<br>
                    01: ON<br>IR -> Freeze</td></tr>

                     <tr><td>Pan</td><td>${createCommandCell('A0 26 P1 00 00 AF')}</td><td>P1=00: OFF<br>01: ON<br>IR -> Pan</td></tr>
                     <tr><td>Play Back</td><td>${createCommandCell('A0 B3 00 00 00 AF')}</td><td>IR→ Playback</td></tr>
                     <tr><td>Record Strat</td><td>${createCommandCell('A0 B2 01 00 00 AF')}</td><td>Same Command to RecordStop</td></tr>

                     <tr><td>PIP</td><td>${createCommandCell('A0 B3 01 00 00 AF')}</td><td>Same Command to PIP exit<td</td></tr>
                     <tr><td>Auto Tune</td><td>${createCommandCell('A0 22 00 00 00 AF')}</td><td>OSD → Auto Tune</td></tr>
                     <tr><td>Capture/Delete</td><td>${createCommandCell('A0 B2 00 00 00 AF')}</td><td>IR→ Capture/Delete</td></tr>
                     <tr><td>AF one push </td><td>${createCommandCell('A0 A3 01 00 00 AF')}</td><td>OSD→ HW→ AF Key</td></tr>
                     <tr><td>AWB one push</td><td>${createCommandCell('A0 22 01 00 00 AF')}</td><td>OSD→ Auto White Balance</td></tr>
                     <tr><td>AWB one push</td><td>${createCommandCell('A0 22 01 00 00 AF')}</td><td>OSD→ Auto White Balance</td></tr>
                     <tr><td>AWB one push</td><td>${createCommandCell('A0 22 01 00 00 AF')}</td><td>OSD→ Auto White Balance</td></tr>
                     <tr><td>Mask/Spotlight</td><td>${createCommandCell('A0 27 p1 00 00 AFF')}</td><td>P1=00: disable<br>01: mask<br>02: spotlight<br>OSD→ Mask<br>OSD→ Spotlight</td></tr>
                     <tr><td>Mask/Spotlight</td><td>${createCommandCell('A0 27 p1 00 00 AF')}</td><td>P1=00: disable<br>01: mask<br>02: spotlight<br>OSD→ Mask<br>OSD→ Spotlight</td></tr>

                     <tr><td>Zoom Limit</td><td>${createCommandCell('A0 40 P1 00 00 AF')}</td><td>P1=02 : 40x (lens 10x *dzoom 4x)<br>03:100x (lens 10x * dzoom10x)<br>04: 300x (lens 10x * dzoom 10x)<br>OSD→ Zoom Limit</td></tr>

                     <tr><td>Zoom Direct Step</td><td>${createCommandCell('A0 13 P1 P2 00 AF')}</td><td>P1=low byte 0-(215 +127)<br>P2= high byte0-(215 +127)<br>Lens zoom = 347
                     Sensor + digital zoom == 88</td></tr>

                     <tr><td>Zoom step</td><td>${createCommandCell('A0 12 P1 P2 00 AF')}</td><td>P1= 00 – A, follow IR behavior<br>01: +A, follow IR behavior<br>P2= step unit 0-255</td></tr>

                     <tr><td>Zoom start </td><td>${createCommandCell('A0 11 P1 00 00 AF')}</td><td>P1=tele : 0x20 - 0x27 are available available stop : 0x00 OSD -> Zoom</td></tr>

                     <tr><td>Brightness Direc</td><td>${createCommandCell('A0 30 P1 P2 P3 AF')}</td><td>P1=00 : ae OFF<br>01 : ae ON<br>P2=low byteae OFF : 0 - 297 ae ON : 0 - 18<br>P3=high byte<br>P3=high byte
                        ae OFF : 0 - 297 ae ON : 0 – 18ae OSD -> Brightness</td></tr>
 
                     <tr><td>Brightness Step</td><td>${createCommandCell('A0 39 P1 00 00 AF')}</td><td>P1=00 : -A, follow IR behavior
                        01: +A follow IR behavior
                        OSD → Brightness</td></tr>
                        
                     <tr><td>Focus Start</td><td>${createCommandCell('A0 1A P1 00 00 AF')}</td><td>P1= far: 0X20- 0X27 are 
                     available  Near: 0X30-0X37 Stop 0x00 OSD →Brightness</td></tr>
                       
                     <tr><td>Focus Direct</td><td>${createCommandCell('A0 1B P1 P2 00 AF')}</td><td>P1= LOW BYTE (Full range 0-1551)<br>P2= high byte
                     (full range 0-1551)</td></tr>

                     <tr><td>Focus Step </td><td>${createCommandCell('A0 1C P1 00 00 AF')}</td><td>P1= 00 : -A, follow IR 
                     behavior<br>01:+A, follow IR behavior</td></tr>

                     <tr><td>Image Mode</td><td>${createCommandCell('A0 A9 P1 00 00 AF')}</td><td>P1 = 00:normal<br>01: film<br>02: slide OSD→ Mode </td></tr>

                     <tr><td>Photo/Text</td><td>${createCommandCell('A0 A7 P1 00 00 AF')}</td><td>P1=00: photo<br>01: text<br>02: gray OSD→Photo/Text</td></tr>

                     <tr><td>Slide show</td><td>${createCommandCell('A0 04 P1 00 00 AF')}</td><td>P1=00: off<br>01: ON<br>OSD→ slide show</td></tr>

                     <tr><td>Menu </td><td>${createCommandCell('A0 A0 06 00 00 AF')}</td><td>IR → Menu</td></tr>
                     <tr><td>Up</td><td>Up</td><td>IR → Up</td></tr>
                     <tr><td>Down</td><td>${createCommandCell('A0 A0 03 00 00 AF ')}</td><td>IR → Down</td></tr>
                     <tr><td>Left</td><td>${createCommandCell('A0 A0 04 00 00 AF')}</td><td>IR → Left</td></tr>
                     <tr><td>Right</td><td>${createCommandCell('A0 A0 05 00 00 AF')}</td><td>IR → Right</td></tr>
                     <tr><td>Enter</td><td>${createCommandCell('A0 A0 01 00 00 AF')}</td><td>IR → Enter</td></tr>
                     <tr><td>Preset Load</td><td>${createCommandCell('A0 03 00 00 P1 AF')}</td><td>P1 = 1-8 group index OSD → Preset load</td></tr>

                     <tr><td>Preset Save</td><td>${createCommandCell('A0 03 00 01 P1 AF')}</td><td>P1= 1-8: group index<br>OSD→ Preset save</td></tr>

                     <tr><td>Factory Reset</td><td>${createCommandCell('A0 03 01 00 00 AF')}</td><td>OSD→ Factory Reset</td></tr>
                     <tr><td>Audio Lavals</td><td>${createCommandCell('A0 D4 p1 00 00 AF')}</td><td>P1=0-10<br>OSD→Audio levels</td></tr>
                         
                     <tr><td>Audio out volume</td><td>${createCommandCell('A0 D6 p1 00 00 AF')}</td><td>P1=0-31<br>OSD→ Audio out volume</td></tr>
                     </table>`;
      }
      else if (val === 'LC-100') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> LC-100<br>TCP-IP Port no 5080<br> SERIAL PORT NO. 9600</h2>
        <img src="LC-100.png" alt="LC-100" width="500" height="auto" style="max-height: 350px;">
        </div>
                <table>
                  <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">TCP-IP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('5080')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>
                    <tr><td>POWER OFF</td><td>${createCommandCell('55 F0 05 01 73 52 43 0D')}</td><td></td></tr>
                    <tr><td>POWER ON</td><td>${createCommandCell('Power on (NOT supported. Hardware limitation)')}</td><td></td></tr>
                    <tr><td>Source id (channel - 1)</td><td>${createCommandCell('55 F0 06 01 73 43 48 31 01 0D')}</td>
                    <td>Example:55 F0 06 01 73 43 48 31 ID 0D<br>01 HDMI <br>02 3G-SDI <br>03 USB<br>04 IP Camera</td></tr> 
                    <tr><td>Source id (channel - 2)</td><td>${createCommandCell('55 F0 06 01 73 43 48 32 01 0D')}</td>
                    <td>Example:55 F0 06 01 73 43 48 32 ID 0D<br>01 HDMI <br>02 3G-SDI <br>03 USB<br>04 IP Camera</td></tr>




                     <tr><td>BackGround</td><td>${createCommandCell('55 F0 05 01 73 42 47 01 0D')}</td>
                    <td>Example:55 F0 05 01 73 42 47 ID 0D<br>ID:Total  9 Backgrounds </td></tr> 

                     <tr><td>Overlay</td><td>${createCommandCell('55 F0 05 01 73 4C 4F 01 0D')}</td>
                    <td>Example:55 F0 05 01 73 4C 4F ID 0D<br>ID:Total 9 Overlays</td></tr> 

                     <tr><td>Layout</td><td>${createCommandCell('55 F0 05 01 73 4C 4F 01 0D')}</td>
                    <td>Example:55 F0 05 01 73 4C 4F ID 0D<br> ID:Total 12 layouts</td></tr> 
                     <tr><td>Streaming start (channel -1)</td><td>${createCommandCell('55 F0 06 01 73 53 43 31 02 0DF')}</td>
                    <td>Example:55 F0 06 01 73 53 43 ID ID 0D<br> ID: 31 Stream 1<br>32 Stream 2<br>33 Stream 3<br>01 Stream OFF<br>02 Stream start</td></tr> 
                    <tr><td>Recording start</td><td>${createCommandCell('55 F0 04 01 73 52 43 0D')}</td><td></td></tr>
                    <tr><td>Recording Stop</td><td>${createCommandCell('55 F0 04 01 73 53 50 0D')}</td><td></td></tr>
                    <tr><td>Recording pause </td><td>${createCommandCell('55 F0 04 01 73 50 53 0D')}</td><td></td></tr>
                    <tr><td>Recording Resume </td><td>${createCommandCell('55 F0 04 01 73 52 50 0D')}</td><td></td></tr>
                    <tr><td>Scene</td><td>${createCommandCell('55 F0 05 01 73 54 45 01 0D')}</td><td></td></tr>
                    <tr><td>Streaming Stop (channel-1)</td><td>${createCommandCell('55 F0 06 01 73 53 43 31 01 0D')}</td><td></td></tr>
                    <tr><td>Power standby mode</td><td>${createCommandCell('55 F0 05 01 73 53 52 31 0D')}</td><td></td></tr>
                    <tr><td>Power wakeup</td><td>${createCommandCell('55 F0 05 01 73 53 52 32 0D')}</td><td></td></tr>
                    <tr><td>Intermission</td><td>${createCommandCell('55 F0 05 01 73 49 4C 31 0D')}</td><td></td></tr>
                    <tr><td>Intermission live</td><td>${createCommandCell('55 F0 05 01 73 49 4C 30 0D')}</td><td></td></tr>
                </table>`;
      } else if (val === 'LC-200') {
        html = `
         <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> LC-200<br>TCP-IP Port no 5080<br> SERIAL PORT NO. 9600</h2>
        <img src="LC-100.png" alt="LC-100" width="500" height="auto" style="max-height: 350px;">
        </div>
                <table>
                   <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">TCP-IP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('5080')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>

                    <tr><td>Power OFF</td><td>${createCommandCell('55 F0 05 01 73 50 57 30 0D')}</td><td></td></tr>
                    <tr><td>Power ON</td><td>${createCommandCell('Not supported. Hardware Limitation')}</td><td></td></tr>

                    <tr><td>Layout</td><td>${createCommandCell('55 F0 05 01 73 4C 4F 01 0D')}<BR>Example:<BR>55 F0 05 01 73 4C 4F ID 0D</td>
                    <td>ID:Total 12 layouts</td></tr>

                    <tr><td>Background</td><td>${createCommandCell('55 F0 05 01 73 42 47 01 0D')}<br>Example:<br>55 F0 05 01 73 42 47 ID 0D</td>
                    <td>ID:1 to 9</td></tr>

                    <tr><td>Scene</td><td>${createCommandCell('55 F0 05 01 73 54 45 01 0D')}<br>Example:<br>55 F0 05 01 73 54 45 ID 0D</td>
                    <td>ID:1 to 5</td></tr>

                    <tr><td>Source id (channel - 1)</td><td>${createCommandCell('55 F0 06 01 73 43 48 31 01 0D')}<br>Example:<br>55 F0 06 01 73 43 48 31 ID 0D</td>
                    <td>ID:1 HDMI<br>
                           2 HDMI<br>
                           3 HDMI<br>
                           4 HDMI<br>
                           5 IP Cameras </td></tr>

                           <tr><td>Source id (channel - 2)</td><td>${createCommandCell('55 F0 06 01 73 43 48 32 01 0D')}<br>Example:<br>55 F0 06 01 73 43 48 32 ID 0D</td>
                    <td>ID:1 HDMI<br>
                           2 HDMI<br>
                           3 HDMI<br>
                           4 HDMI<br>
                           5 IP Cameras </td></tr>

                           <tr><td>Source id (channel - 3)</td><td>${createCommandCell('55 F0 06 01 73 43 48 33 01 0D')}<br>Example:<br>55 F0 06 01 73 43 48 33 ID 0D</td>
                    <td>ID:1 HDMI<br>
                           2 HDMI<br>
                           3 HDMI<br>
                           4 HDMI<br>
                           5 IP Cameras </td></tr>

                           <tr><td>Source id (channel - 4)</td><td>${createCommandCell('55 F0 06 01 73 43 48 34 01 0D')}<br>Example:<br>55 F0 06 01 73 43 48 34 ID 0D</td>
                    <td>ID:1 HDMI<br>
                           2 HDMI<br>
                           3 HDMI<br>
                           4 HDMI<br>
                           5 IP Cameras </td></tr>

                        <tr><td>Stream channel 1 on</td><td>${createCommandCell('55 F0 06 01 73 53 43 31 02 0D')}</td><td></td></tr>
                        <tr><td>Stream channel 1 off</td><td>${createCommandCell('55 F0 06 01 73 53 43 31 01 0D')}</td><td></td></tr>
                        <tr><td>Stream channel 2 on</td><td>${createCommandCell('55 F0 06 01 73 53 43 32 02 0D')}</td><td></td></tr>
                        <tr><td>Stream channel 2 off</td><td>${createCommandCell('55 F0 06 01 73 53 43 32 01 0D')}</td><td></td></tr>
                        <tr><td>Stream channel 3 off</td><td>${createCommandCell('55 F0 06 01 73 53 43 33 02 0D')}</td><td></td></tr>
                        <tr><td>Stream channel 3 on</td><td>${createCommandCell('55 F0 06 01 73 53 43 33 01 0D')}</td><td></td></tr>
                        <tr><td>Recording Pause</td><td>${createCommandCell('55 F0 04 01 73 50 53 0D')}</td><td></td></tr>
                        <tr><td>Recording Resume </td><td>${createCommandCell('55 F0 04 01 73 52 50 0D')}</td><td></td></tr>
                        <tr><td>Snapshot</td><td>${createCommandCell('55 F0 04 01 73 53 53 0D')}</td><td></td></tr>
                        <tr><td>Standby</td><td>${createCommandCell('55 F0 05 01 73 53 52 31 0D')}</td><td></td></tr>
                        <tr><td>Wakeup </td><td>${createCommandCell('55 F0 05 01 73 53 52 32 0D')}</td><td>Wakeup, active only power mode was standby</td></tr>
                            
                    
                        <tr><td>Intermission</td><td>${createCommandCell('55 F0 05 01 73 49 4C 31 0D')}</td><td></td></tr>
                        <tr><td>Intermission live</td><td>${createCommandCell('55 F0 05 01 73 49 4C 30 0D')}</td><td></td></tr>
                        <tr><td>Recording Start</td><td>${createCommandCell('55 F0 04 01 73 52 43 0D')}</td><td></td></tr>
                        <tr><td>Recording Stop</td><td>${createCommandCell('55 F0 04 01 73 53 50 0D')}</td><td></td></tr>
                   

                </table>`;
      } else if (val === 'LC-300') {
        html = `
       <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> LC-300<br>TCP-IP Port no 5080<br> SERIAL PORT NO. 9600</h2>
        <img src="LC-100.png" alt="LC-100" width="500" height="auto" style="max-height: 350px;">
        </div>
                <table>
                    <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Function</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">TCP-IP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('5080')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>
                    <tr><td>Power Off</td><td>${createCommandCell('55 F0 05 01 73 50 57 30 0D')}</td><td></td></tr>
                    <tr><td>Power On</td><td>${createCommandCell('N\A')}</td><td>Power on(NOT supported. Hardware limitation)</td></tr>
                    <tr><td>Standby mode </td><td>${createCommandCell('55 F0 05 01 73 53 52 31 0D')}</td><td></td></tr>
                    <tr><td>Wake up </td><td>${createCommandCell('55 F0 05 01 73 53 52 32 0D')}</td><td></td></tr>
                    <tr><td>Recording start</td><td>${createCommandCell('55 F0 04 01 73 52 43 0D')}</td><td></td></tr>
                    <tr><td>Recording pouse </td><td>${createCommandCell('55 F0 04 01 73 50 53 0D')}</td><td></td></tr>
                    <tr><td>Recording Resume</td><td>${createCommandCell('55 F0 04 01 73 52 50 0D')}</td><td></td></tr>
                    <tr><td>Recording Stop</td><td>${createCommandCell('55 F0 04 01 73 53 50 0D')}</td><td></td></tr>
                    <tr><td>Snapshot</td><td>${createCommandCell('55 F0 04 01 73 53 53 0D')}</td><td></td></tr>
                    <tr><td>Layout</td><td>${createCommandCell('55 F0 05 01 73 4C 4F 01 0D')}</td><td> Total layouts-12<br>For Example:<br>55 F0 04 01 73 4C 4F (01~12) 0D</td></tr>
                    <tr><td>Background</td><td>${createCommandCell('55 F0 05 01 73 42 47 01 0D')}</td><td>Total-9 BG <br> For Example:<br>55 F0 04 01 73 42 47 (00~09)</td></tr>
                    <tr><td>OverLay</td><td>${createCommandCell('55 F0 05 01 73 4f 4C 01 0D')}</td><td>overlay off 00 <br> For Example:<br> 55 F0 05 01 73 4F 4C (00~01)</td></tr>
                    <tr><td>Source Chainal 1</td><td>${createCommandCell('55 F0 06 01 73 43 48 31 01 0D')}</td><td>chainal-1 input 1~4 <br>For Example:<br>55 F0 01 73 43 48 31 (1~4) 0D</td></tr>
                    <tr><td>Source  Chainal- 2 </td><td>${createCommandCell('55 F0 06 01 73 43 48 32  02 0D')}</td><td>Chainal 2 input<br>1~4 <br> Fpr EXample:<br> 55 F0 05 01 73 43 48  32 (1~4) 0D</td></tr>
                    <tr><td>Source  Chainal- 3 </td><td>${createCommandCell('55 F0 06 01 73 43 48 33  03 0D')}</td><td>Chainal 3 input<br>1~4 <br> Fpr EXample:<br> 55 F0 05 01 73 43 48  33 (1~4) 0D</td></tr>
                    <tr><td>Source  Chainal- 4 </td><td>${createCommandCell('55 F0 06 01 73 43 48 34  04 0D')}</td><td>Chainal 4 input<br>1~4 <br> Fpr EXample:<br> 55 F0 05 01 73 43 48  34 (1~4) 0D</td></tr>
                   
                    <tr><td>Intermisssion </td><td>${createCommandCell('55 F0 05 01 73 49 4c 31 0D')}</td><td></td></tr>
                    <tr><td>Live</td><td>${createCommandCell('55 F0 05 01 73 49 4c 30 0D')}</td><td></td></tr>
                    <tr><td>Streaming Stop</td><td>${createCommandCell('55 F0  06 01 73 53 43 31 01 0D')}</td><td>Chainal-1</td></tr>
                     <tr><td>Streaming Start</td><td>${createCommandCell('55 F0  06 01 73 53 43 31 02 0D')}</td><td>Chainal-1</td></tr>
                    
                    <tr><td>USB Backup Stop</td><td>${createCommandCell('55 F0 04 01 73 42 55 31 0D')}</td><td></td></tr>
                    <tr><td>USB Backup Start</td><td>${createCommandCell('55 F0 04 01 73 42 55 30 0D')}</td><td></td></tr>
                </table>`;

      } else if (val === 'CamConnectPro') {
        html = `
       <h2>CamConnectPro<br>UDP PORT NO 9587 <br> TCP Port NO 9387</h2>

        <table>
           <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Fanction</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9587')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">TCP-IP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9387')}
                      </td>
                      <td></td>
                    </tr>
         <tr><td>Voice Trackin on</td><td>${createCommandCell('{ "Command" : "SetVoiceTracking","Status" : true }')}</td><td>Remark</td></tr>
         <tr><td>Voice Trackin Off</td><td>${createCommandCell('{ "Command" : "SetVoiceTracking","Status" : false }')}</td><td></td></tr>  
         <tr><td>Power Off</td><td>${createCommandCell('{ "Command" : "StandBy" }')}</td><td></td></tr>
          <tr><td>Layout</td><td>${createCommandCell('{"Command" : "SetVideoSourceLayoutFormat","SourceLayoutFormat": 0   }')}</td><td>SourceLayoutFormat : <br>
          -1: UnKnow <br>0: 1x1 <br>1: 1x2 <br>2:1x4<br> 3:1x3<br>
          ps: Enable if SwitchingMode is NoSwitching<br> and SourceLayoutDefine is Custom </td></tr>
           
             
             
           <tr><td>Camera id</td><td>${createCommandCell('{ "Command" : "SetVideoSourcePos2ByCamID", "CameraID" : 2}')}</td><td>Set Camera on Position2 By CameraID (position 1~4)
                "CameraID" : <br> Use "GetCamIdWithIpOrLocation" to get camera id with ip,<br>
                        -1 : It assign no camera display<br>
                        ps: Enable if SwitchingMode is NoSwitching and<br> SourceLayoutDefine is Custom </td></tr>

         <tr><td>Power On</td><td>${createCommandCell('{ "Command" : "WakeUp" }')}</td><td></td></tr>         
         <tr><td>Reboot</td><td>${createCommandCell('{ "Command" : "Reboot" }')}</td><td>Restart</td></tr>      
          
        </table>`;
      }
      else if (val === 'VC-B50U') {
        html = `
       <h2>CamConnectPro<br>UDP PORT NO 52381<br> TCP Port NO 9387</h2>

        <table>
           <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Fanction</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">UDP PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('52381')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;">SERIAL PORT NO</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('9600')}
                      </td>
                      <td></td>
                    </tr>
         
                            
        </tr>
        </table>`;
      }
      else if (val === 'Lumens N60D') {
        html = `
       <h2>N60<br>HTTP Port No<br> This Command work only on Chrome WEB Brouser</h2>

        <table>
           <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Fanction</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">HTTP Port No 80</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('80')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;"> Power On </td>
                      <td style="text-align:center; font-weight:bold; color:black;">
                        ${createCommandCell('')}
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:blue;">Layout's </td>
                      <td style="text-align:center; font-weight:bold; color:black;">
                        ${createCommandCell('http://192.168.29.149/cgi/source.cgi?&SrcLayoutMode=1&SrcAudio=1&SrcoffPosi=0&SrcPipSize=2 ')}
                            ')}
                      </td>
                      <td>Please look the parameter
                         "0" = Single  Window  Example :SrcLayoutMode=0<br>SrcPipSize=0
                          1 = Double Window(PIP)  Example :SrcLayoutMode=1<br>SrcPipSize=1
                          2 = PBP =Example :SrcLayoutMode=2<br>SrcPipSize=2
                          3 = Videowall Example :SrcLayoutMode=3<br>SrcPipSize=3
                          </td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:blue;">Sorce Change  </td>
                      <td style="text-align:center; font-weight:bold; color:black;">
                        ${createCommandCell('http://192.168.29.149/cgi/source.cgi?SrcConn=1')}')}
                                                                                             
                            ')}
                      </td>
                      <td>Please look the parameter
                         1 To253 no of Ip Camera
                          </td>
                    </tr>
                            
        
        </table>`;
      }
      else if (val === 'Lumens N40E') {
        html = `
       <h2>N40E<br>HTTP Port No<br> This Command work only on Chrome WEB Brouser</h2>

        <table>
           <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: blue;">Fanction</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Commands</th>
                 <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: blue;">Description</th>
                 </tr>
                 <tr>
                      <td style="font-weight:bold; color:blue;">HTTP Port No 80</td>
                      <td style="text-align:center; font-weight:bold; color:blue;">
                        ${createCommandCell('80')}
                      </td>
                    </tr>

                    <tr>
                      <td style="font-weight:bold; color:blue;"> Power On </td>
                      <td style="text-align:center; font-weight:bold; color:black;">
                        ${createCommandCell('')}
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td style="font-weight:bold; color:blue;">Sorce Select  1 st N0E</td>
                      <td style="text-align:center; font-weight:bold; color:black;">
                          ${createCommandCell('enable - http://192.168.1.11/cgi/video.cgi?VdoUsbExtCamIP=192.168.1.10')}<br>
                          ${createCommandCell('disable-http://192.168.1.12/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.13/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.14/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.15/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.16/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br>
                          ${createCommandCell('http://192.168.1.17/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<<br>
                          ${createCommandCell('http://192.168.1.18/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.18/cgi/video.cgi?VdoUsbExtFind=1')} <br>                                                                                                                                                       
                          
                            ')}
                      </td>
                      <td>Please look the parameter
                        
                          </td>
                    </tr>
                    <tr>
                      
           <td style="font-weight:bold; color:blue;">2ed N40E </td>
                      <td style="text-align:center; font-weight:bold; color:black;">
                          ${createCommandCell('enable http://192.168.1.12/cgi/video.cgi?VdoUsbExtCamIP=192.168.1.10')}')}<br>
                          ${createCommandCell('disable-http://192.168.1.11/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.13/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.14/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.15/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.16/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.17/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.18/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>                                                                   
                            ')}
                      </td>
                      <td>Please look the parameter
                         1 To253 no of Ip Camera
                          </td>
                    </tr>           
             
                    <td style="font-weight:bold; color:blue;">3ed N40E </td>
                      <td style="text-align:center; font-weight:bold; color:black;">
                          ${createCommandCell('enable http://192.168.1.12/cgi/video.cgi?VdoUsbExtCamIP=192.168.1.10')}')}

                          ${createCommandCell('disable-http://192.168.1.11/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.13/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.14/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.15/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.16/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.17/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.18/cgi/video.cgi?VdoUsbExtCamCtrl=0')}  <br>                                                                  
                            ')}
                      </td>
                      <td>Please look the parameter
                         1 To253 no of Ip Camera
                          </td>
                    </tr>   
             <td style="font-weight:bold; color:blue;">4th N40E </td>
                      <td style="text-align:center; font-weight:bold; color:black;">
                        ${createCommandCell('enable - http://192.168.1.13/cgi/video.cgi?VdoUsbExtCamIP=192.168.1.10')}')}<br>


                          ${createCommandCell('disable-http://192.168.1.11/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.12/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.14/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.15/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.16/cgi/video.cgi?VdoUsbExtCamCtrl=0')}<br> 
                          ${createCommandCell('http://192.168.1.17/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>
                          ${createCommandCell('http://192.168.1.18/cgi/video.cgi?VdoUsbExtCamCtrl=0')} <br>                                                                   
                            ')}
                      </td>
                      <td>Please look the parameter
                         1 To253 no of Ip Camera
                          </td>
                    </tr>         
        
        </table>`;
      }
      output.innerHTML = html;
      document.getElementById('pdfDownloadBtn').style.display = html ? 'inline-block' : 'none';
      document.getElementById('pdfDownloadBtn').style.display = html ? 'inline-block' : 'none';
    }

    function handleCypressChange(select) {
      saveSelectedModel(select);
      const val = select.value;
      const output = document.getElementById('modelCommands');
      let html = '';

      if (val === 'CSC-VPR-3420') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> CSC-VPR-3420<br>TCP-IP Port no 23<br> SERIAL PORT NO. 19200</h2>
        <img src="MED-VPR-3420.png" alt="MED-VPR-3420" width="500" height="auto" style="max-height: 350px;">
        </div>
        <table>
              <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">FUNCTION</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                </tr>

                 <tr><td>TCP-IP PORT NO</td><td>${createCommandCell('23')}</td><td></td></tr>
                <tr><td>SERIAL PORT NO</td><td>${createCommandCell('19200')}</td><td></td></tr>
            <tr><td>Preset's</td><td>${createCommandCell('set window layout mode N1 ')}</td><td>Set the window layout mode<br>Available values for N1:<br>0 [Matrix mode]<br>
            1 [PiP mode]<br>
            2 [PoP mode]<br>
            3 [Quad mode]<br>
            4 [Preset 1]<br>
            5 [Preset 2]<br>
            6 [Preset 3]<br>
            7 [Preset 4]</td></tr>
            <tr><td>Audio output</td><td>${createCommandCell('set audio out N1 route N2')}</td><td>Route the specified audio source to the specified audio output<br>N1 = A~B [Output port]<br>Available values for N2:<br>1 [Input 1]<br>
            2 [Input 2]<br>
            3 [Input 3]<br>
            4 [Input 4]<br>
            5 [Window 1]<br>
            6 [Window 2]<br>
            7 [Window 3]<br>
            8 [Window 4]</td></tr>
            <tr><td>Factory reset</td><td>${createCommandCell('set factory default')}</td><td>Restore the unit’s settings, except for User EDIDs, to their factory
            jdefault settings.

            </td></tr>
            <tr><td>Singal Window output</td><td>${createCommandCell('set out N1 route N2')}</td><td>Route the specified input to the specified output
                    <BR>N1 = A~B    [Output port]<BR>
                    N2 = 1~4  [Input port]<br>
                    Note: Valid in matrix mode only
                        </td></tr>
            
        </table>`;
      }
      else if (val === 'CLUX-2HPIP') {
        html = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;">CLUX-2HPIP<br>TCP-IP Port no 23<br> SERIAL PORT NO. 19200</h2>
        <img src="CLUX-2HPIP.png" alt="CLUX-2HPIP" width="500" height="auto" style="max-height: 350px;">
        </div>
        <table>
             <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">FUNCTION</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                </tr>

                
            <tr><td>TCP-IP PORT NO</td><td>${createCommandCell('23')}</td><td></td></tr>
                <tr><td>SERIAL PORT NO</td><td>${createCommandCell('19200')}</td><td></td></tr>
            <tr><td>Mode's</td><td>${createCommandCell('SET WINDOW LAYOUT MODE N1')}</td><td> 
            1 [PIP mode]<br>
            2 [SBS mode]<br>
            4 [POP mode]<br>
            

            <tr><td>Full Screen mode</td><td>${createCommandCell('SET OUT A ROUTE N1')}</td><td>Switch to full screen routing mode and show input N1.<br>N1 = 1 ~ 2 [Input]
            </td></tr>
            <tr><td>AUDIO OUTPUT</td><td>${createCommandCell('SET OUT A AUDIO SOURCE N1')}</td><td>Select the HDMI audio source to send to the output.<BR>N1 = 1 ~ 2 [Input]</td></tr>
            <tr><td>PRESET'S</td><td>${createCommandCell('RECALL PRESET N1')}</td><td>Recall the saved configuration from preset N1.<BR>N1 = 1 ~ 4 [Preset number]
            </td></tr> 
            <tr><td>FACTORY RESET</td><td>${createCommandCell('SET FACTORY DEFAULT')}</td><td>Reset all configurations to the factory defaults</td></tr> 
            <tr><td>STATIC/DHCP MODE</td><td>SET IP MODE N1</td><td>Set the IP address assignment mode<BR>Available values for N1:<BR>
            0 [Static IP mode]<BR>
            1 [DHCP mode]</td></tr>
            <tr><td>SET IP </td><td>${createCommandCell('SET IP ADDR N1')}</td><td>Set the static IP address<BR>N1 = X.X.X.X [X = 0 ~ 255] FOR EXAMPLE:<BR> 192.168.1.50</td></tr>
            <tr><td>SUBNET MASK</td><td>${createCommandCell('SET NETMASK N1')}</td><td>Set the static netmask address.<BR>N1 = X.X.X.X [X = 0 ~ 255]<BR>EXAMPLE:<BR> 255.255.255.0</td></tr>
            
            <tr><td>GETWAY</td><td>${createCommandCell('SET GATEWAY N1')}</td><td>Set the static gateway address<BR>N1 = X.X.X.X [X = 0 ~ 255]<BR> EXAMPLE:<BR>192.168.1.1</td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('SET POWER OFF')}</td><td></td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('SET POWER ON')}</td><td></td></tr> 
         </table>`;

      } else if (val === 'CPLUS-V4H4HPA') {
        html = `
         <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;">CPLUS-V4H4HPA<br>TCP-IP Port no 23<br> SERIAL PORT NO. 19200</h2>
        <img src="CPLUS-V4H4HPA.png" alt="CPLUS-V4H4HPA" width="500" height="auto" style="max-height: 350px;">
        </div>
        <table>
              <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">FUNCTION</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                </tr>
                  <tr><td>TCP-IP PORT NO</td><td>${createCommandCell('23')}</td><td></td></tr>
                <tr><td>SERIAL PORT NO</td><td>${createCommandCell('19200')}</td><td></td></tr>
            <tr><td>Power On</td><td>${createCommandCell('N/A')}</td><td></td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('N/A')}</td><td></td></tr>
            <tr><td>Preset Recall</td><td>${createCommandCell('PRESET N1')}</td><td>1ST YOU HAVE TO SET THE PRESET ON WEBGUI THEN IT IS WORCKING <BR> N1=1(PRESET NO)</td></tr>
            <tr><td></td><td></td><td></td></tr>
            <tr>
                <td>OutPuts</td>
                <td>${createCommandCell('SET OUT N1 ROUT N2')}</td>
                <td>
                    Route the specified input to the specified output.<br>
                    N1 = A~D <span style="margin-left: 20px;">[output port]</span><br>
                    N2 = 1~4 <span style="margin-left: 20px;">[input port]</span>
                </td></tr>
  
    </table>`;
       

      } else if (val === 'CPLUS-V8H8HPA') {
        html = `
         <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;">CPLUS-V8H8HPA<br>TCP-IP Port no 23<br> SERIAL PORT NO. 19200</h2>
        <img src="CPLUS-V4H4HPA.png" alt="CPLUS-V4H4HPA" width="500" height="auto" style="max-height: 350px;">
        </div>
        <table>
              <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">FUNCTION</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                </tr>
                  <tr><td>TCP-IP PORT NO</td><td>${createCommandCell('23')}</td><td></td></tr>
                <tr><td>SERIAL PORT NO</td><td>${createCommandCell('19200')}</td><td></td></tr>
            <tr><td>Power On</td><td>${createCommandCell('N/A')}</td><td></td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('N/A')}</td><td></td></tr>
            <tr><td>Preset Recall</td><td>${createCommandCell('SET ROUTE PRESET N1')}</td><td>1ST YOU HAVE TO SET THE PRESET ON WEBGUI THEN IT IS WORCKING <BR> N1=1(PRESET NO)</td></tr>
            <tr><td></td><td>Matrix Mode </td><td></td></tr>
            <tr>
                <td>OutPuts</td>
                <td>${createCommandCell('SET OUT N1 ROUT N2')}</td>
                <td>
                    Route the specified input to the specified output.<br>
                    N1 = A~H <span style="margin-left: 20px;">[output port]</span><br>
                    N2 = 1~8 <span style="margin-left: 20px;">[input port]</span>
                </td></tr>
  
    </table>`;
      }

      else if (val === 'CPLUS-V4H2HUSB') {
        html = `
         <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;">CPLUS-V4H2HUSB<br>TCP-IP Port no 23<br> SERIAL PORT NO. 19200</h2>
        <img src="CPLUS-V4H2HUSB.png" alt="CPLUS-V4H2HUSB" width="500" height="auto" style="max-height: 350px;">
        </div>
        <table>
             <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">FUNCTION</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                </tr>
                <tr><td>TCP-IP PORT NO</td><td>${createCommandCell('23')}</td><td></td></tr>
                <tr><td>SERIAL PORT NO</td><td>${createCommandCell('19200')}</td><td></td></tr>

            <tr><td>Power On</td><td>${createCommandCell('N/A')}</td><td></td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('N/A')}</td><td></td></tr>
            <tr><td>Telnet User name </td><td>${createCommandCell('admin')}</td><td>for loging in herclus</td></tr>
            <tr><td>Telnet Password</td><td>admin</td><td>for lging in herclus </td></tr>
             <tr><td>Telnet Password Off </td><td>${createCommandCell('set telnet login OFF')}</td><td>User Authuntication Off For Party Control</td></tr>
             <tr><td>Telnet Password ON </td><td>${createCommandCell('set telnet login ON')}</td><td>User Authuntication On For Securaty</td></tr>
            <tr><td>Output</td><td>${createCommandCell('set out N1 route N2')}</td><td>Route the specified input to the specified output.
                 <br>N1 = A~B     [HDMI output port]<br>Available values for N2:
                 <br>1  [USB-C input 1]<br>
                 2 [USB-C input 2] <br>
                 3 [HDMI input 3]<br>
                 4 [HDMI input 4]<br>
                 Note: Valid in matrix mode only</td></tr>
                 <tr><td>Output</td><td>${createCommandCell('get out N1 route')}</td><td>Show which input is currently routed to the specified output <br>
                   
                 N1 = A~B [HDMI output port] <br> Note: Valid in matrix mode only. </td></tr>

                 <tr><td>preset set</td><td>${createCommandCell('set current route to preset N1')}<br>  <br> 
                 </td><td>Save all current routing assignments to the specified preset<br> N1 = 1~3 [Preset number]</td></tr>
                 <tr><td>preset recall</td><td>${createCommandCell('set route preset N1')}</td><td>N1 = 1~3  [Preset number] <br>Activate the routing assignments saved in the specified preset.</td></tr> 
                 <tr><td> Set USB host </td><td>${createCommandCell('set usb host N1 route 1')}</td><td>Route the specified USB host to the specified USB devices
                    <br> Available values for N1:<br> 
                    1 [USB-C input 1]<br>
                    2 [USB-C input 2]<br>
                    3 [HDMI input 3]<br>
                    4 [HDMI input 4]<br> Note: Valid in USB manual mode only.</td></tr>
                    <tr><td>Recall USB Host </td><td>${createCommandCell('get usb host N1 route')}</td><td><br>
                    <br> Available values for N1:<br> 
                    1 [USB-C input 1]<br>
                    2 [USB-C input 2]<br>
                    3 [HDMI input 3]<br>
                    4 [HDMI input 4]<br> Note: Valid in USB manual mode only. </td></tr> 
                    <tr><td>Automatic USB Host </td><td>${createCommandCell('set usb host auto mode N1')}</td><td>Set the automatic USB host switching behavior of the unit.<br>
                        Available values for N1:<br>
                        ON [Auto switching enabled]<br>
                        OFF  [Auto switching disabled] </td></tr>
                        <tr><td>automatic USB switching </td><td>${createCommandCell('get usb host auto mode')}</td><td>Show the current automatic USB switching mode of the unit</td></tr>


                        <tr><td>Layouts</td><td>${createCommandCell('set window layout mode N1')}</td><td>
                            Set the units display and window layout mode.<br>
                            Available values for N1:<br>
                            1  =  [2 Display PoP]<br>
                            2  =  [2 Display Top & Bottom]<br>
                            3  =  [2 Display PiP]<br>
                            4  =  [3 Display PoP]<br>
                            5  =  [3 Display Top & Bottom]<br>
                            6  =  [3 Display PiP]<br>
                            7  =  [4 Display Quad]<br>
                            8  =  [4 Display PoP]<br>
                            9  =  [4 Display Top & Bottom]<br>
                            10 =  [4 Display PiP]<br>
                            11 =  [Dual Monitor Full]<br>
                            12 =  [Dual Monitor PoP]<br>
                            13 =  [Dual Monitor Top & Bottom]<br>
                            14 =  [Dual Monitor PiP] </td></tr>
                        <tr><td>Power Off</td><td>${createCommandCell('N/A')}</td><td></td></tr>
        </table>`;
      }
      else if (val === 'CPLUS-V4H2HPIP') {
        html = `
         <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> CPLUS-V4H2HPIP<br>TCP-IP Port no 23<br> SERIAL PORT NO. 19200</h2>
        <img src="MED-VPR-3420.png" alt="MED-VPR-3420" width="500" height="auto" style="max-height: 350px;">
        </div>
        <table>
            <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">Function</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                </tr>
                <tr><td>TCP-IP PORT NO</td><td>${createCommandCell('23')}</td><td></td></tr>
                <tr><td>SERIAL PORT NOT </td><td>${createCommandCell('19200')}</td><td></td></tr>
            <tr><td>Power On</td><td>${createCommandCell('set power N1')}</td><td>Set the units power state<br>Available values for N1:<br>ON [Power on]<br>
            OFF [Power off (standby mode)]</td></tr>
            <tr><td>PRESET'S</td><td>${createCommandCell('set window layout mode N1')}</td><td>Set the window layout mode.<BR>
            Available values for N1:<BR>
            0 [Matrix mode]<BR>
            1 [PiP mode]<BR>
            2 [PoP mode]<BR>
            3 [Quad mode]<BR>
            4 [Auto mode]<BR>
            5 [Preset 1]<BR>
            6 [Preset 2]<BR>
            7 [Preset 3]<BR>
            8 [Preset 4]</td></tr>
             <tr><td>AUDIO</td><td>${createCommandCell('set audio out N1 route N2')}</td><td>Route the specified audio source to the specified audio output<BR>N1 = A~B [Output port]<BR>Available values for N2:<BR>1 [Input 1]
            2 [Input 2]<BR>
            3 [Input 3]<BR>
            4 [Input 4]<BR>
            5 [Window 1]<BR>
            6 [Window 2]<BR>
            7 [Window 3]<BR>
            8 [Window 4]</td></tr>
              <tr><td>AUDIO ROUTE</td><td>${createCommandCell('get audio out N1 route')}</td><td>Show the current audio source routed to the specified audio output<BR>N1 = A~B [Output port]
                </td></tr>
                <tr><td>Singal Window outut</td><td>${createCommandCell('set out N1 route N2')}</td><td>Route the specified input to the specified output
                    <BR>N1 = A~B    [Output port]<BR>
                    N2 = 1~4  [Input port]<br>
                    Note: Valid in matrix mode only
                        </td></tr>
                <tr><td>Power Off</td><td>${createCommandCell('Set Power on')}</td><td></td></tr>
                  <tr><td>Power Off</td><td>${createCommandCell('Set Power off')}</td><td></td></tr>

               <tr><td>RESET</td><td>${createCommandCell('set factory default')}</td><td>Restore the units settings, except for User EDIDs, to the their factory
                default settings.</td></tr>
                
        </table>`;
      } else if (val === 'CPLUS-V4H2HA') {
        html = `
       <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 20px;">
        <h2 style="margin: 10PX;"> CPLUS-V4H2HA<br> SERIAL PORT NO. 19200</h2>
        <img src="CPLUS-V4H2HA.png" alt="CPLUS-V4H2HA" width="500" height="auto" style="max-height: 350px;">
        </div>
        <table>
             <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">FUNCATION</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                </tr>

                 <tr><td>SERIAL PORT NO 19200</td><td>${createCommandCell('19200')}</td><td>Show the full command list</td></tr>             
            <tr><td>Power On</td><td>${createCommandCell('SET POWER N1')}</td><td>Turn the unit on or off (stand-by mode).<br>Available values for N1:<br>ON      [Power on] <br> OFF       [Power off]</td></tr>
            <tr><td>HELP</td><td>${createCommandCell('HELP')}</td><td>Show the full command list</td></tr>
            <tr><td>Frimwame info</td><td>${createCommandCell('GET FW VER')}</td><td>Show the unit current firmware version.</td></tr>
             <tr><td>Reset</td><td>${createCommandCell('SET FACTORY DEFAULT')}</td><td>Reset the unit to the factory defaults.</td></tr>   
             <tr><td>HDCP</td><td>${createCommandCell('set in n1 hdcp mode n2')}</td><td>n1 = 1,2,3,4 <br> n2 = 0 (0-HDCP Support off ,1 Refer to sorce)<br>The new feture is added for Apple HDCP Mode. <br>1 set the HDCP Behavior of the specified input<br>Status : in n1 hdcp mode n2</td></tr>
             <tr><td>HDCP STATUS</td><td>${createCommandCell('get in n1 hdcp mode')}</td><td>n1 = 1,2,3,4,<br> status : in n1 hdcp mode n2<br>n2 = 0,01 (0-HDCP Support off , 1-Refer to sorce. <br> check the current  HDCP mode behavior used by the specified input <br> Status: in n1 hdcp mode n2 </td></tr>
            
        </table>`; 
      } else if (val === 'USB-SW-MX-422') {
        html = `
           <h2><BR> SERIAL PORT NO 19200</h2>
        <table>
             <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">Function</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                </tr>

              <tr><td>SERIAL PORT NO </td><td>19200</td><td></td></tr>
            <tr><td>Power On</td><td>N/A</td><td></td></tr>
            <tr><td>Power Off</td><td>N/A</td><td></td></tr>
        </table>`;
      }

      else if (val === 'CDPS-P311R') {
        html = `
       <h2>TCP/Telnet port no 23</h2>
        <table>
             <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Remark</th>
                </tr>
            <tr><td>Power On</td><td>N/A</td><td></td></tr>
            <tr><td>Power Off</td><td>N/A</td><td></td></tr>
        </table>`;
      }

      else if (val === 'CPLUS-V32USB-c') {
        html = `
       <h2>TCP/Telnet port no 23</h2>
        <table>
             <tr>
                 <th style="text-align: center; font-weight: bold; padding: 5px color: black; background-color: orange;">Description</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Commands</th>
                <th style="text-align: center;  font-weight: bold; padding: 5px color: black; background-color: orange;">Remark</th>
                </tr>
            <tr><td>Power On</td><td>N/A</td><td></td></tr>
            <tr><td>Power Off</td><td>N/A</td><td></td></tr>
            <tr><td>Output's</td><td>set out N1 route N2</td><td>
              Route the specified input to the specified output<br>
              Available values for N1:<br>
              A [HDMI output A]<br>
              B [HDMI output B]<br>
              Available values for N2:<br>
              1 [USB-C input]<br>
              2 [HDMI input 1]<br>
              3 [HDMI input 2]<br>

              </td>    

        </table>`;
      }
      output.innerHTML = html;
      document.getElementById('pdfDownloadBtn').style.display = html ? 'inline-block' : 'none';
    }

    function handleOtherChange(select) {
      saveSelectedModel(select);
      const val = select.value;
      const output = document.getElementById('modelCommands');
      let html = '';

      if (val === 'DAP-0808-DSP') {
        html = ` <h2>UDP PORT NO 5062</h2>
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Remark</th>
            </tr>
            <tr><td>Power On</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 02 FF')}</td><td></td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('01 00 00 06 00 00 00 01 81 01 04 00 03 FF')}</td><td></td></tr>
            <!-- More rows can be added here -->
        </table>`;



      } else if (val === 'DAP-0404-DSP') {
        html = `
        <h2>UDP PORT NO 5062</h2>
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Remark</th>
            </tr>
            <tr><td>Power On</td><td>${createCommandCell('N/A')}</td><td></td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('N/A')}</td><td></td></tr>
            <!-- More rows can be added here -->
        </table>`;
      }
      else if (val === 'Samsung-QM-72C') {
        html = `
        <h2>TCP-IP Port NO:1515<br>Serial Port No 9600<br>Ensure Ex-Link cable or network control is enabled in settings</h2>
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: orrangewhite;">Funcation</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: orrangewhite;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: orrangewhite;">Description</th>
            </tr>
            <tr><td>Power On</td><td>${createCommandCell('AA 11 FE 01 01 11')}</td><td></td></tr>
            <tr><td>Power Off</td><td>${createCommandCell('AA 11 FE 01 00 10')}</td><td></td></tr>

             <tr><td>Vol Mute</td><td>${createCommandCell('AA 13 FE 01 01 13')}</td><td></td></tr>
              <tr><td>Vol UNMute</td><td>${createCommandCell('AA 13 FE 01 00 12')}</td><td></td></tr>
              <tr><td>Vol UP</td><td>${createCommandCell('AA 62 FE 01 00 61')}</td><td></td></tr>
              <tr><td>Vol Down</td><td>${createCommandCell('AA 62 FE 01 01 62')}</td><td></td></tr>
              <tr><td>HDMI-1</td><td>${createCommandCell('AA 14 FE 01 21 34')}</td><td></td></tr>
              <tr><td>HDNI-2</td><td>${createCommandCell('AA 14 FE 01 23 36')}</td><td></td></tr>
              <tr><td>HDMI-3</td><td>${createCommandCell('AA 14 FE 01 31 44')}</td><td></td></tr>
              


            <!-- More rows can be added here -->
        </table>`;
      }
      else if (val === 'BXB-FCS-6350') {
        html = `
      
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: orrangewhite;">Funcation</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: orrangewhite;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: orrangewhite;">Description</th>
                 <img src="BXB look At Me.png" alt="BXB look At Me" width="1400" height="auto" style="max-height: 600px;">
            </tr>
            <tr><td>Password</td><td img.src = >${createCommandCell('CheckPSW,00000$0d$0a')}</td><td></td></tr>
            <tr><td>User name </td><td>${createCommandCell('admin$0d$0a')}</td><td></td></tr>

             <tr><td>Mode</td><td>${createCommandCell('Setmode,Mode,1$0d$0a')}</td><td>1 = Chairman Mode <br> 2= Normal <br>3= FiFo Mode <br> 4= Over Ride Mode</td></tr>
              <tr><td>Vol UNMute</td><td>${createCommandCell('N/A')}</td><td>>TCP-IP Port NO:6667<br>Serial Port No 9600<br>Our R&D Has Chackedit.<br>IT seems that you Need to Use Hex to to send command .<br> Also,Here the code to change to chairman mode <br>
                                   53 65 74 4d 6f 64 65 2c 4d 6f 64 65 2c 31 0D 0A</td></tr>
              <tr><td>Vol UP</td><td>${createCommandCell('N/A')}</td><td></td></tr>
              <tr><td>Vol Down</td><td>${createCommandCell('N/A')}</td><td></td></tr>
              <tr><td>N/A</td><td>${createCommandCell('N/A')}</td><td></td></tr>
              <tr><td>N/A</td><td>${createCommandCell('N/A')}</td><td></td></tr>
              <tr><td>N/A</td><td>${createCommandCell('N/A')}</td><td></td></tr>
              


            <!-- More rows can be added here -->
            </table>`;
          }

           else if (val === 'KRAMER EXT3-21-XR-TR') {
        html = `
        <h2>UDP PORT NO 50000<BR> TCP-IP PORT NOT 50000</h2>
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Function</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
            </tr>
            <tr><td>UDP PORT NO </td><td>${createCommandCell('50000')}</td><td></td></tr>
            <tr><td>TCP-IP PORT NO </td><td>${createCommandCell('50000')}</td><td></td></tr>
            <tr><td>RELAY UP</td><td>${createCommandCell('##01@RELAY-STATE 2,0')}</td><td></td></tr>
             <tr><td>RELAY DOWN</td><td>${createCommandCell('##01@RELAY-STATE 2,1')}</td><td></td></tr>
              Sennheiser TCC2

            <!-- More rows can be added here -->
        </table>`;
      }
      
           else if (val === 'Sennheiser TCC2') {
        html = `
        <h2>UDP PORT NO 45 <BR> TCP-IP PORT NOT 45</h2>
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Function</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
            </tr>
            <tr><td>UDP PORT NO </td><td>${createCommandCell('45')}</td><td></td></tr>
            <tr><td>TCP-IP PORT NO </td><td>${createCommandCell('45')}</td><td></td></tr>
            <tr><td>GREEN COLOUR </td><td>${createCommandCell('{"device":{"led":{"custome":{"color":{"GREEN"}}}}')}</td><td></td></tr>
            <tr><td>BLUE COLOUR</td><td>${createCommandCell('{"device":{"led":{"custome":{"color":{"BLUE"}}}}')}</td><td></td></tr>
            <tr><td>CYAN COLOUR </td><td>${createCommandCell('{"device":{"led":{"custome":{"color":{"CYAN"}}}}')}</td><td></td></tr>
            <tr><td>MIC MUTE </td><td>${createCommandCell('{"audio":{"mute":"true"}}')}</td><td></td></tr>
            <tr><td>MIC UNMUTE</td><td>${createCommandCell('{"audio":{"mute":"false"}}')}</td><td></td></tr>
            
            

            <!-- More rows can be added here -->
        </table>`;
      }
      
      else if (val === 'Lindy 8x8 Matrix Switcher 4K 60Hz Lindy No. 38334') {
        html = `
        <h2>RS-232 Port No 115200/<h2>
          <h2>TCP-Ip port no 8000 or 23 /<h2>
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Function</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
            </tr>
            <tr><td>Serial Port No </td><td>${createCommandCell('115200')}</td><td></td></tr>
            
            tr><td>Usen Id  </td><td>${createCommandCell('Admin')}</td><td></td></tr>
            <tr><td>Password  </td><td>${createCommandCell('admin')}</td><td></td></tr>
            <tr><td>Power On </td><td>${createCommandCell('s power 1!')}</td><td></td></tr>
            <tr><td>Power off </td><td>${createCommandCell('s power 0!')}</td><td></td></tr>
            <tr><td>Help  </td><td>${createCommandCell('help!')}</td><td>list for all command</td></tr>
            <tr><td>Preset Recall </td><td>${createCommandCell('s recall preset 1!')}</td><td>Total Preset 8 <br> if yout other preset  then change 1,2,3,4,5,6,7,8</td></tr>
            <tr><td>Preset set </td><td>${createCommandCell('s save preset 1!')}</td><td>Total Preset 8 <br> if yout other preset  then change 1,2,3,4,5,6,7,8</td></tr>
            
            

            <!-- More rows can be added here -->
        </table>`;
      }
       else if (val === 'AudioTechnica DSP ATDM-0604a') {
        html = `
        <h2>TCP-IP port No 17300<h2>
          <h2>Please use(\x0d)delometer(\x0d)<h2>
         
        <table>
            <tr>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Function</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Commands</th>
                <th style="text-align: center; font-weight: bold; font-size: 25px; color: black; background-color: blue;">Description</th>
            </tr>
             <tr><td>Preset Recall -1 </td><td>${createCommandCell('call_preset S 0000 00 NC 1 \x0d')}</td><td></td></tr>
            <tr><td>Preset Recall -2 </td><td>${createCommandCell('call_preset S 0000 00 NC 2 \x0d')}</td><td></td></tr>
            <tr><td>Preset Recall -3 </td><td>${createCommandCell('call_preset S 0000 00 NC 3 \x0d')}</td><td></td></tr>
            <tr><td>Preset Recall -4 </td><td>${createCommandCell('call_preset S 0000 00 NC 4 \x0d')}</td><td></td></tr>
            <tr><td>USB-MMute </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 10,33,33,305,0,305,1,33,0,511 \x0d')}</td><td> Please fist delimeter (\x0d)</td></tr>
            <tr><td>USB - Unmute </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 10,33,33,305,0,305,0,33,0,511 \x0d')}</td><td>s_input_gain_level S 0000 00 NC 10,33,33,305,0,305,0,33,0,511(\x0d)</td></tr>
            <tr><td>Chainal-1 Mute  </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 0,0,0,0,1,0,1,0,1,0 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-1 UnMute </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 0,0,0,370,1,370,0,0,1,370 \x0d')}</td><td></td></tr>
           <tr><td>Chainal-2 Mute  </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 1,0,0,0,1,0,1,0,1,0 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-2 UnMute </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 1,0,0,370,1,370,0,0,1,370 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-3 Mute  </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 2,0,0,0,1,0,1,0,1,0 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-3 UnMute </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 2,0,0,370,1,370,0,0,1,370 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-4 Mute  </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 3,0,0,0,1,0,1,0,1,0 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-4 UnMute </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 3,0,0,370,1,370,0,0,1,370 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-5 Mute  </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 4,0,0,0,1,0,1,0,1,0 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-5 UnMute </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 4,0,0,370,1,370,0,0,1,370 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-6 Mute  </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 5,0,0,0,1,0,1,0,1,0 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-6 UnMute </td><td>${createCommandCell('s_input_gain_level S 0000 00 NC 5,0,0,370,1,370,0,0,1,370 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-1 output mute   </td><td>${createCommandCell('s_output_mute S 0000 00 NC 1,1 \x0D')}</td><td></td></tr>
            <tr><td>Chainal-1 output UnMute </td><td>${createCommandCell('s_output_mute S 0000 00 NC 1,0 \x0D')}</td><td></td></tr>
            <tr><td>Chainal-1 output VoL+ 10% </td><td>${createCommandCell('s_output_level S 0000 00 NC 1,11,1,411,0,511 \x0D')}</td><td></td></tr>
            <tr><td>Chainal-1 output VOL+ 25% </td><td>${createCommandCell('s_output_level S 0000 00 NC 1,31,1,411,0,511 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-1 output VoL+ 35% </td><td>${createCommandCell('s_output_level S 0000 00 NC 1,70,1,411,0,511 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-1 output Vol+ 55% </td><td>${createCommandCell('s_output_level S 0000 00 NC 1,111,1,411,0,511 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-1 output Vol+ 70% </td><td>${createCommandCell('s_output_level S 0000 00 NC 1,211,1,411,0,511 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-1 output Vol+ 80%  </td><td>${createCommandCell('s_output_level S 0000 00 NC 1,311,1,411,0,511 \x0d')}</td><td></td></tr>
            <tr><td>Chainal-1 output Vol+ 100% </td><td>${createCommandCell('s_output_level S 0000 00 NC 1,411,1,411,0,511 \x0d')}</td><td></td></tr>
            

            <!-- More rows can be added here -->
        </table>`;
      }
      output.innerHTML = html;
      document.getElementById('pdfDownloadBtn').style.display = html ? 'inline-block' : 'none';
    }
  

    function copyToClipboard(text) {
      navigator.clipboard.writeText(text).then(() => {
        alert('Command copied: ' + text);
      }, err => {
        alert('Failed to copy text');
      });
    }

    function getImageDataForPdf(imageElement) {
      return new Promise(resolve => {
        const loadImage = () => {
          if (imageElement.naturalWidth < 32 || !imageElement.naturalHeight) {
            resolve(null);
            return;
          }
          try {
            const imageCanvas = document.createElement('canvas');
            imageCanvas.width = imageElement.naturalWidth;
            imageCanvas.height = imageElement.naturalHeight;
            imageCanvas.getContext('2d').drawImage(imageElement, 0, 0);
            resolve({
              dataUrl: imageCanvas.toDataURL('image/png'),
              width: imageElement.naturalWidth,
              height: imageElement.naturalHeight
            });
          } catch (error) {
            if (!window.html2canvas) {
              resolve(null);
              return;
            }
            html2canvas(imageElement, { useCORS: true, allowTaint: true, backgroundColor: null })
              .then(canvas => resolve({
                dataUrl: canvas.toDataURL('image/png'),
                width: canvas.width,
                height: canvas.height
              }))
              .catch(() => resolve(null));
          }
        };

        if (imageElement.complete) loadImage();
        else imageElement.addEventListener('load', loadImage, { once: true });
        imageElement.addEventListener('error', () => resolve(null), { once: true });
      });
    }

    async function downloadPDF() {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      const content = document.getElementById("modelCommands");
      const table = content.querySelector("table");
      const savedSelection = JSON.parse(localStorage.getItem('commandFinderSelectedModel') || 'null');
      const currentSelection = Array.from(document.querySelectorAll('.navbar select')).find(select => select.value);
      const modelName = savedSelection?.model || currentSelection?.value || 'commands';
      const safeFileName = modelName.replace(/[^a-z0-9-_]+/gi, '_');

      doc.setFontSize(18);
      doc.text(`Command Table - ${modelName}`, 14, 20);

      if (table) {
        const tableForPdf = table.cloneNode(true);
        tableForPdf.querySelectorAll('.copy-btn').forEach(copyButton => copyButton.remove());
        const firstRow = tableForPdf.querySelector('tr');
        if (firstRow) {
          const tableHead = document.createElement('thead');
          tableHead.appendChild(firstRow);
          tableForPdf.insertBefore(tableHead, tableForPdf.firstChild);
        }

        let tableStartY = 30;
        for (const imageElement of content.querySelectorAll('img')) {
          const imageData = await getImageDataForPdf(imageElement);
          if (!imageData) continue;

          const maxWidth = 170;
          const maxHeight = 70;
          const scale = Math.min(maxWidth / imageData.width, maxHeight / imageData.height, 1);
          const imageWidth = imageData.width * scale;
          const imageHeight = imageData.height * scale;
          if (tableStartY + imageHeight + 8 > 190) {
            doc.addPage();
            tableStartY = 20;
          }
          try {
            doc.addImage(imageData.dataUrl, 'PNG', 14, tableStartY, imageWidth, imageHeight);
            tableStartY += imageHeight + 8;
          } catch (error) {
            console.warn('Image could not be embedded in PDF:', error);
          }
        }

        doc.autoTable({
          html: tableForPdf,
          startY: tableStartY,
          theme: 'grid',
          styles: { lineColor: [0, 0, 0], lineWidth: 0.25 },
          headStyles: { fillColor: [0, 102, 255], textColor: [255, 255, 255], fontStyle: 'bold', lineColor: [0, 0, 0], lineWidth: 0.25 },
          bodyStyles: { lineColor: [0, 0, 0], lineWidth: 0.25 }
        });

        doc.save(`${safeFileName || 'commands'}_commands.pdf`);
      } else {
        alert("No table to download.");
      }
    }
  </script>
</body>

</html>
